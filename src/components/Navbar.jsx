import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div style={{ padding: "10px 20px", background: "#222", color: "#fff", display: "flex", justifyContent: "space-between" }}>
      <h3>FakeStore</h3>
      <button onClick={() => { logout(); navigate("/"); }}>Logout</button>
    </div>
  );
};

export default Navbar;
