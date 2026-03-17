import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("enrollment@darshan.ac.in");
  const [password, setPassword] = useState("password123");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });

      const role = res.data.user.role;

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", role);
      localStorage.setItem("name", res.data.user.name);

      // 🔥 ROLE BASED REDIRECT
      if (role === "Admin") navigate("/admin");
      else if (role === "Patient") navigate("/patient");
      else if (role === "Doctor") navigate("/doctor");
      else if (role === "Receptionist") navigate("/reception");
      else alert("Unknown Role");

    } catch (err) {
      console.log(err);
      alert("Login Failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}