import { useSelector } from "react-redux";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import Location from "./Location";

const Profile = () => {
  const { user } = useSelector((state) => state.users);
  if (!user) return null;
  return (
    <Container className="mt-5">
      <Row><Col md={{ size: 6, offset: 3 }}>
        <Card><CardBody>
          <h2>Profile</h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <Location />
        </CardBody></Card>
      </Col></Row>
    </Container>
  );
};
export default Profile;