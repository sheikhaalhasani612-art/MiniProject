import mongoose from "mongoose";

const PostSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ["job", "skill"], default: "job" },
    category: { type: String, enum: ["Tech", "Marketing", "Design", "Sales", "Management"], default: "Tech" },
    locationType: { type: String, enum: ["Remote", "Hybrid", "Onsite"], default: "Remote" },
    urgent: { type: Boolean, default: false },
    deadline: { type: Date },
    email: { type: String, required: true },
    likes: {
      count: { type: Number, default: 0 },
      users: { type: [String], default: [] },
    },
    relevanceScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

PostSchema.pre("save", function (next) {
  this.relevanceScore = this.likes.count * 2 + (this.urgent ? 10 : 0) + (this.type === "job" ? 5 : 0);
  next();
});

const PostModel = mongoose.model("posts", PostSchema);
export default PostModel;