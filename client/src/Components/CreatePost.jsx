import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createPost } from "../Features/postSlice";
import { Container, Row, Col, Form, FormGroup, Label, Input, Button } from "reactstrap";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("job");
  const [category, setCategory] = useState("Tech");
  const [locationType, setLocationType] = useState("Remote");
  const [urgent, setUrgent] = useState(false);
  const [deadline, setDeadline] = useState("");
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.users);

  const validate = () => {
    const newErrors = {};
    if (!title.trim() || title.length < 3) newErrors.title = "Title at least 3 chars";
    if (!description.trim() || description.length < 10) newErrors.description = "Description at least 10 chars";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const email = user?.email;
    if (!email) {
      alert("You must be logged in");
      navigate("/login");
      return;
    }
    const result = await dispatch(createPost({ title, description, type, category, locationType, urgent, deadline, email }));
    if (result.meta.requestStatus === "fulfilled") {
      alert("Post created!");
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
          <h3>Create Post</h3>
          <FormGroup>
            <Label for="title">Title</Label>
            <Input id="title" value={title} onChange={e => setTitle(e.target.value)} />
            {errors.title && <p className="error">{errors.title}</p>}
          </FormGroup>
          <FormGroup>
            <Label for="description">Description</Label>
            <Input id="description" type="textarea" rows={4} value={description} onChange={e => setDescription(e.target.value)} />
            {errors.description && <p className="error">{errors.description}</p>}
          </FormGroup>
          <Row form>
            <Col md={6}><Col md={6}>
          <FormGroup>
            <Label for="type">Type</Label>
            <Input id="type" type="select" value={type} onChange={e => setType(e.target.value)}>
              <option value="job">Job</option>
              <option value="skill">Skill</option>
            </Input>
          </FormGroup>
            </Col></Col>
            <Col md={6}><FormGroup><Label>Category</Label><Input type="select" value={category} onChange={e => setCategory(e.target.value)}><option>Tech</option><option>Marketing</option><option>Design</option><option>Sales</option><option>Management</option></Input></FormGroup></Col>
          </Row>
          <FormGroup><Label>Work Location</Label><div className="radio-group">{["Remote","Hybrid","Onsite"].map(loc => (<Label check key={loc} inline><Input type="radio" name="loc" checked={locationType === loc} onChange={() => setLocationType(loc)} /> {loc}</Label>))}</div></FormGroup>
          <FormGroup check><Label check><Input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> Urgent (+10 priority)</Label></FormGroup>
          <FormGroup><Label>Deadline</Label><Input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} /></FormGroup>
          <Button type="submit" color="primary">Publish</Button>
        </Form>
      </Col></Row>
    </Container>
  );
};
export default CreatePost;