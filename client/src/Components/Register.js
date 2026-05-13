import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../Features/userSlice";
import { Container, Row, Col, Form, FormGroup, Label, Input, Button } from "reactstrap";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.users);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) navigate("/");
  }, [navigate]);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!email.includes("@")) newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password required";
    else if (password.length < 4) newErrors.password = "Password must be at least 4 characters";
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords must match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;
    const result = await dispatch(registerUser({ name, email, password }));
    if (result.meta.requestStatus === "fulfilled") {
      navigate("/login");
    } else {
      const errorMsg = result.payload?.error || result.error?.message || "Registration failed";
      setServerError(errorMsg);
      console.error("Registration error:", result.payload);
    }
  };

  return (
    <Container className="mt-5">
      <Row>
        <Col md={{ size: 6, offset: 3 }}>
          <Form onSubmit={handleSubmit}>
            <h2>Register</h2>
            {serverError && <div className="error">{serverError}</div>}
            <FormGroup>
              <Label>Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
              {errors.name && <p className="error">{errors.name}</p>}
            </FormGroup>
            <FormGroup>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              {errors.email && <p className="error">{errors.email}</p>}
            </FormGroup>
            <FormGroup>
              <Label>Password</Label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              {errors.password && <p className="error">{errors.password}</p>}
            </FormGroup>
            <FormGroup>
              <Label>Confirm Password</Label>
              <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
            </FormGroup>
            <Button type="submit" block disabled={isLoading}>
              {isLoading ? "Registering..." : "Sign Up"}
            </Button>
            <p className="mt-3">Already have an account? <Link to="/login">Login</Link></p>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;