import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());
app.use(cors());


const connectString = "mongodb+srv://admin:admin@connecthubcluster.77wvirt.mongodb.net/connecthub?appName=ConnectHubCluster";
mongoose.connect(connectString);
mongoose.connection.once("open", () => console.log("✅ MongoDB connected"));
mongoose.connection.on("error", (err) => console.error("MongoDB error:", err));


const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const User = mongoose.model("User", UserSchema);

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ["job", "skill"], default: "job" },
    category: { type: String, enum: ["Tech", "Marketing", "Design", "Sales", "Management"], default: "Tech" },
    locationType: { type: String, enum: ["Remote", "Hybrid", "Onsite"], default: "Remote" },
    urgent: { type: Boolean, default: false },
    deadline: { type: Date },
    email: { type: String, required: true },
    likes: { type: Number, default: 0 },
    likedBy: [{ type: String }],
    relevanceScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);
const Post = mongoose.model("Post", PostSchema);


const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  jwt.verify(token, "secret", (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.userId = decoded.id;
    next();
  });
};


app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || name.length < 2) return res.status(400).json({ error: "Name too short" });
    if (!email || !email.includes("@")) return res.status(400).json({ error: "Invalid email" });
    if (!password || password.length < 4) return res.status(400).json({ error: "Password too short" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed });
    await user.save();
    const token = jwt.sign({ id: user._id }, "secret");
    res.json({ token, user: { id: user._id, name, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign({ id: user._id }, "secret");
    res.json({ token, user: { id: user._id, name: user.name, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/api/posts", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/posts", async (req, res) => {
  try {
    const { title, description, type, category, locationType, urgent, deadline, email } = req.body;
    if (!title || title.length < 3) return res.status(400).json({ error: "Title min 3 chars" });
    if (!description || description.length < 10) return res.status(400).json({ error: "Description min 10 chars" });
    if (!email) return res.status(400).json({ error: "Email required" });

    const post = new Post({ title, description, type, category, locationType, urgent, deadline, email });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


app.put("/api/posts/:id/like", authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Not found" });
  const userId = req.userId.toString();
  if (post.likedBy.includes(userId)) {
    post.likes -= 1;
    post.likedBy = post.likedBy.filter(id => id !== userId);
  } else {
    post.likes += 1;
    post.likedBy.push(userId);
  }
  await post.save();
  res.json({ likes: post.likes });
});

app.delete("/api/posts/:id", authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Not found" });
  const user = await User.findById(req.userId);
  if (post.email !== user.email) return res.status(403).json({ error: "Not yours" });
  await post.deleteOne();
  res.json({ message: "Deleted" });
});

app.put("/api/posts/:id/like", authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const userId = req.userId.toString();
    const alreadyLiked = post.likedBy.includes(userId);

    if (alreadyLiked) {
      post.likes -= 1;
      post.likedBy = post.likedBy.filter(id => id !== userId);
    } else {
      post.likes += 1;
      post.likedBy.push(userId);
    }

    
    post.relevanceScore = post.likes * 2 + (post.urgent ? 10 : 0) + (post.type === "job" ? 5 : 0);

    await post.save();
    res.json({ likes: post.likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


app.put("/api/posts/:id", authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const user = await User.findById(req.userId);
    if (post.email !== user.email) return res.status(403).json({ error: "You can only edit your own posts" });

    const { title, description, type, category, locationType, urgent, deadline } = req.body;
    if (title && title.length >= 3) post.title = title;
    if (description && description.length >= 10) post.description = description;
    if (type) post.type = type;
    if (category) post.category = category;
    if (locationType) post.locationType = locationType;
    if (typeof urgent === "boolean") post.urgent = urgent;
    if (deadline) post.deadline = deadline;

    await post.save();
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => console.log("Server on port 3001"));