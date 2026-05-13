import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../Features/userSlice";
import { Navbar, Nav, NavItem } from "reactstrap";
import { FaHome, FaPlus, FaUser, FaSignOutAlt } from "react-icons/fa";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.users);
  const handleLogout = () => { dispatch(logoutUser()); navigate("/login"); };
  if (!user) return null;
  return (
    <Navbar className="header">
      <Nav className="nav">
        <NavItem><Link to="/"><FaHome /> Home</Link></NavItem>
        <NavItem><Link to="/create"><FaPlus /> Create Post</Link></NavItem>
        <NavItem><Link to="/profile"><FaUser /> Profile</Link></NavItem>
        <NavItem><Link onClick={handleLogout}><FaSignOutAlt /> Logout</Link></NavItem>
      </Nav>
    </Navbar>
  );
};
export default Header;