import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../Features/userSlice";
import { Container, Row, Col, Form, FormGroup, Label, Input, Button } from "reactstrap";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, error } = useSelector((state) => state.users);

  useEffect(() => { if (user) navigate("/"); }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <Container className="mt-5">
      <Row><Col md={{ size: 4, offset: 4 }}>
        <Form onSubmit={handleSubmit}>
          <h2>Login</h2>
          {error && <div className="error">{error}</div>}
          <FormGroup><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></FormGroup>
          <FormGroup><Label>Password</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></FormGroup>
          <Button color="primary" block disabled={isLoading}>{isLoading ? "Logging..." : "Login"}</Button>
          <p className="mt-3">No account? <Link to="/register">Register</Link></p>
        </Form>
      </Col></Row>
    </Container>
  );
};
export default Login;