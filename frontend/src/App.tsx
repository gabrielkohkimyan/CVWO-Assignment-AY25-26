import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import TopicListPage from "./pages/TopicListPage";
import PostListPage from "./pages/PostListPage";
import PostViewPage from "./pages/PostViewPage";
import { login as apiLogin } from "./services/api";

const LoginDialog: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!username.trim()) {
      setError("Username is required");
      return;
    }

    try {
      const response = await apiLogin(username);
      login(response.user, response.token);
      onClose();
      setUsername("");
      setError("");
    } catch (error) {
      console.error("Login failed:", error);
      setError("Login failed. Please try again.");
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Login</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Username"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleLogin()}
          error={!!error}
          helperText={error}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleLogin} variant="contained">
          Login
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const AppContent: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Gossip with Go
          </Typography>
          {isAuthenticated ? (
            <>
              <Typography sx={{ mr: 2 }}>Welcome, {user?.username}</Typography>
              <Button color="inherit" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <Button color="inherit" onClick={() => setLoginOpen(true)}>
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Container>
        <Routes>
          <Route path="/" element={<TopicListPage />} />
          <Route path="/topics/:topicId" element={<PostListPage />} />
          <Route path="/posts/:postId" element={<PostViewPage />} />
        </Routes>
      </Container>

      <LoginDialog open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
