import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../Services/api";
    

interface LoginProps {
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
}

const Login: React.FC<LoginProps> = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        username,
        passwordHash: password
      });

      localStorage.setItem("token", res.data.token);
      setIsAuthenticated(true);
      navigate("/");
    } catch (error) {
      alert("Invalid login credentials");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLogin} style={styles.card}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Login
        </button>

        

        <p style={{ marginTop: "10px" }}>
  Don't have an account? <Link to="/register">Register</Link>
</p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4e73df, #1cc88a)"
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column" as const,
    width: "300px"
  },
  input: {
    marginBottom: "15px",
    padding: "10px"
  },
  button: {
    padding: "10px",
    background: "#4e73df",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Login;