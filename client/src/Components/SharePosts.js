import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../features/postSlice';
import { Button, Input, FormGroup, Label, Row, Col, Container } from 'reactstrap';

const SharePosts = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('job');
  const [category, setCategory] = useState('Tech');
  const [locationType, setLocationType] = useState('Remote');
  const [urgent, setUrgent] = useState(false);
  const [deadline, setDeadline] = useState('');
  const [titleError, setTitleError] = useState('');
  const [descError, setDescError] = useState('');
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.users);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let valid = true;
    if (!title.trim() || title.length < 3) {
      setTitleError('Title must be at least 3 characters');
      valid = false;
    } else {
      setTitleError('');
    }
    if (!description.trim() || description.length < 10) {
      setDescError('Description must be at least 10 characters');
      valid = false;
    } else {
      setDescError('');
    }
    if (!valid) return;

    const result = await dispatch(createPost({ title, description, type, category, locationType, urgent, deadline }));
    if (result.meta.requestStatus === 'fulfilled') {
      alert('Post created successfully!');
      setTitle('');
      setDescription('');
      setType('job');
      setCategory('Tech');
      setLocationType('Remote');
      setUrgent(false);
      setDeadline('');
    } else {
      alert('Error: ' + (result.payload?.error || 'Unknown error'));
    }
  };

  if (!user) return null;

  return (
    <Container className="share-post-container">
      <h4>Share Opportunity</h4>
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          {titleError && <p className="error">{titleError}</p>}
        </FormGroup>
        <FormGroup>
          <Label>Description</Label>
          <Input type="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          {descError && <p className="error">{descError}</p>}
        </FormGroup>
        <Row>
          <Col md={3}>
            <FormGroup>
              <Label>Type</Label>
              <Input type="select" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="job">Job Opening</option>
                <option value="skill">Skill Share</option>
              </Input>
            </FormGroup>
          </Col>
          <Col md={3}>
            <FormGroup>
              <Label>Category</Label>
              <Input type="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Tech</option>
                <option>Marketing</option>
                <option>Design</option>
                <option>Sales</option>
                <option>Management</option>
              </Input>
            </FormGroup>
          </Col>
          <Col md={3}>
            <Label>Work Location</Label>
            <div className="radio-group">
              {['Remote', 'Hybrid', 'Onsite'].map((loc) => (
                <Label check key={loc} inline>
                  <Input type="radio" name="locationType" checked={locationType === loc} onChange={() => setLocationType(loc)} />
                  {loc}
                </Label>
              ))}
            </div>
          </Col>
          <Col md={3}>
            <FormGroup check>
              <Label check>
                <Input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
                Urgent post
              </Label>
            </FormGroup>
          </Col>
        </Row>
        <FormGroup>
          <Label>Application Deadline</Label>
          <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        </FormGroup>
        <Button type="submit" color="primary">
          PostIT
        </Button>
      </form>
    </Container>
  );
};

export default SharePosts;