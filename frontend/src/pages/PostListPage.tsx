import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Stack,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { getTopic, getPostsByTopic, createPost } from "../services/api";
import { Topic, Post } from "../types";
import { useAuth } from "../contexts/AuthContext";
import PostCard from "../components/PostCard";

const PostListPage: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [topicId]);

  const loadData = async () => {
    if (!topicId) return;

    try {
      const [topicData, postsData] = await Promise.all([
        getTopic(parseInt(topicId)),
        getPostsByTopic(parseInt(topicId)),
      ]);
      setTopic(topicData);
      setPosts(postsData);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!user || !topicId) return;

    try {
      await createPost(parseInt(topicId), title, content, user.id);
      setOpenDialog(false);
      setTitle("");
      setContent("");
      loadData();
    } catch (error) {
      console.error("Failed to create post:", error);
    }
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (!topic) return <Typography>Topic not found</Typography>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Button onClick={() => navigate("/")} sx={{ mb: 2 }}>
        ← Back to Topics
      </Button>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h3">{topic.title}</Typography>
          <Typography color="text.secondary">{topic.description}</Typography>
        </Box>
        {isAuthenticated && (
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpenDialog(true)}
          >
            Create New Post
          </Button>
        )}
      </Box>

      <Stack spacing={3}>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onViewPost={(id) => navigate(`/posts/${id}`)}
          />
        ))}
      </Stack>

      {posts.length === 0 && (
        <Typography color="text.secondary" sx={{ textAlign: "center", mt: 4 }}>
          No posts yet. Create the first one!
        </Typography>
      )}

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Create New Post</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Title"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Content"
            fullWidth
            multiline
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            onClick={handleCreatePost}
            variant="contained"
            disabled={!title.trim() || !content.trim()}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default PostListPage;
