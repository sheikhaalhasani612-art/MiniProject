import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchPosts, likePost, deletePost } from "../Features/postSlice";
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";
import { FaThumbsUp, FaTrash, FaEdit } from "react-icons/fa";
import moment from "moment";

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.posts);
  const { user } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleLike = (id) => dispatch(likePost(id));
  const handleDelete = (id) => {
    if (window.confirm("Delete this post?")) dispatch(deletePost(id));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <Container className="mt-4">
      <Row>
        <Col md={12}>
          {items.map((post) => (
            <Card key={post._id} className="mb-3">
              <CardBody>
                <h5>{post.title}</h5>
                <p>{post.description}</p>   
                <div className="mb-2">
                  <span className={`badge ${post.type === "job" ? "job" : "skill"}`}>
                    {post.type === "job" ? "💼 Job" : "🧠 Skill"}
                  </span>
                  <span className="badge category">{post.category}</span>
                  <span className="badge location">{post.locationType}</span>
                  {post.urgent && <span className="urgent">⚡ Urgent</span>}
                </div>
                {post.deadline && (
                  <div>
                    <small>📅 Deadline: {moment(post.deadline).format("ll")}</small>
                  </div>
                )}
                <small>
                  By {post.email} • {moment(post.createdAt).fromNow()}
                </small>
                <div className="mt-2">
                  <Button size="sm" color="light" onClick={() => handleLike(post._id)}>
                    <FaThumbsUp /> {post.likes}
                  </Button>
                  {user && user.email === post.email && (
                    <>
                      <Button
                        size="sm"
                        color="warning"
                        tag={Link}
                        to={`/edit/${post._id}`}
                        className="ms-2"
                      >
                        <FaEdit /> Edit
                      </Button>
                      <Button
                        size="sm"
                        color="danger"
                        className="ms-2"
                        onClick={() => handleDelete(post._id)}
                      >
                        <FaTrash />
                      </Button>
                    </>
                  )}
                </div>
              </CardBody>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default Home;