import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchPosts, updatePost } from "../Features/postSlice";
import { Container, Row, Col, Form, FormGroup, Label, Input, Button } from "reactstrap";

const EditPost = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.users);
  const posts = useSelector((state) => state.posts.items);
  const [form, setForm] = useState({
    title: "", description: "", type: "job", category: "Tech", locationType: "Remote", urgent: false, deadline: ""
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (posts.length === 0) dispatch(fetchPosts());
  }, [dispatch, posts.length]);

  useEffect(() => {
    const post = posts.find(p => p._id === id);
    if (post) {
      setForm({
        title: post.title,
        description: post.description,
        type: post.type,
        category: post.category,
        locationType: post.locationType,
        urgent: post.urgent,
        deadline: post.deadline ? post.deadline.slice(0,10) : ""
      });
    }
  }, [id, posts]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim() || form.title.length < 3) newErrors.title = "Title at least 3 chars";
    if (!form.description.trim() || form.description.length < 10) newErrors.description = "Description at least 10 chars";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const result = await dispatch(updatePost({ id, postData: form }));
    if (result.meta.requestStatus === "fulfilled") {
      alert("Post updated!");
      navigate("/");
    } else {
      alert("Error: " + (result.payload?.error || "Unknown"));
    }
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <Container className="mt-4">
      <Row><Col md={{ size: 8, offset: 2 }}>
        <Form onSubmit={handleSubmit} className="create-post-form">
          <h3>Edit Post</h3>
          <FormGroup><Label>Title</Label><Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} />{errors.title && <p className="error">{errors.title}</p>}</FormGroup>
          <FormGroup><Label>Description</Label><Input type="textarea" rows={4} value={form.description} onChange={e => setForm({...form, description: e.target.value})} />{errors.description && <p className="error">{errors.description}</p>}</FormGroup>
          <Row form>
            <Col md={6}><FormGroup><Label>Type</Label><Input type="select" value={form.type} onChange={e => setForm({...form, type: e.target.value})}><option value="job">Job</option><option value="skill">Skill</option></Input></FormGroup></Col>
            <Col md={6}><FormGroup><Label>Category</Label><Input type="select" value={form.category} onChange={e => setForm({...form, category: e.target.value})}><option>Tech</option><option>Marketing</option><option>Design</option><option>Sales</option><option>Management</option></Input></FormGroup></Col>
          </Row>
          <FormGroup><Label>Work Location</Label><div className="radio-group">{["Remote","Hybrid","Onsite"].map(loc => (<Label check key={loc} inline><Input type="radio" name="loc" checked={form.locationType === loc} onChange={() => setForm({...form, locationType: loc})} /> {loc}</Label>))}</div></FormGroup>
          <FormGroup check><Label check><Input type="checkbox" checked={form.urgent} onChange={e => setForm({...form, urgent: e.target.checked})} /> Urgent (+10 priority)</Label></FormGroup>
          <FormGroup><Label>Deadline</Label><Input type="date" value={form.deadline} onChange={e => setForm({...form, deadline: e.target.value})} /></FormGroup>
          <Button type="submit" color="primary">Update Post</Button>
        </Form>
      </Col></Row>
    </Container>
  );
};
export default EditPost;