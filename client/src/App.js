import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import CreatePost from "./Components/CreatePost";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Profile from "./Components/Profile";
import EditPost from "./Components/EditPost";
import "./App.css";

function App() {
  const { user } = useSelector((state) => state.users);
  const loggedIn = !!user;

  return (
    <BrowserRouter>
      {loggedIn && <Header />}
      <div className="main-content">
        <Routes>
          <Route path="/" element={loggedIn ? <Home /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create" element={loggedIn ? <CreatePost /> : <Navigate to="/login" />} />
          <Route path="/profile" element={loggedIn ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/edit/:id" element={loggedIn ? <EditPost /> : <Navigate to="/login" />} />
        </Routes>
      </div>
      {loggedIn && <Footer />}
    </BrowserRouter>
  );
}
export default App;