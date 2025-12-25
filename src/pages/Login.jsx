import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../css/login.css";




const Login = () => {

    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const {login} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = () => {
        if(user === "ram" && password === "12345"){
            login();
            navigate("/products");

        } else {
            alert("Invalid credentials");
        }
    };

    return (
    <div className="login-container">
        <div className="login-box">
            <h2>Login Page</h2>
            <input placeholder="Username" onChange={(e) => setUser(e.target.value)} />
            <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
        </div>
    </div>
    );
};
export default Login;