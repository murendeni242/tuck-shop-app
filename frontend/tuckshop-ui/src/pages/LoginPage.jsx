import { useState } from "react";
import axiosClient from "../api/axiosClient";
import { Button, TextField, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getUserRole, logout } from "../utils/auth";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await axiosClient.post("/Auth/login", null, {
        params: { email, password },
      });

      if (!res.data || !res.data.token) {
        alert("Login failed: no token received");
        return;
      }

      localStorage.setItem("token", res.data.token);

      // Determine role from token
      const role = getUserRole();

      if (role === "Admin") {
        navigate("/products"); // Admin goes to ProductsPage with full privileges
      } else if (role === "Customer") {
        navigate("/products"); // Customer goes to ProductsPage but limited features
      } else {
        logout();
        alert("Unknown role, cannot login");
      }
    } catch (err) {
      console.error("Login error:", err.response || err.message);
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom>
        Login
      </Typography>

      <TextField
        fullWidth
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        fullWidth
        type="password"
        label="Password"
        sx={{ mt: 2 }}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        sx={{ mt: 2 }}
        variant="contained"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </Button>
    </Container>
  );
};

export default LoginPage;
