import React, { useEffect, useState } from "react";
import { Container, Typography, Paper, Box, Button } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { getPost, getCommentsByPost, createComment } from "../services/api";
import { Post, Comment } from "../types";
import { useAuth } from "../contexts/AuthContext";
import CommentSection from "../components/CommentSection";

const PostViewPage: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [postId]);

  const loadData = async () => {
    if (!postId) return;

    try {
      const [postData, commentsData] = await Promise.all([
        getPost(parseInt(postId)),
        getCommentsByPost(parseInt(postId)),
      ]);
      setPost(postData);
      setComments(commentsData);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (content: string) => {
    if (!user || !postId) return;

    try {
      await createComment(parseInt(postId), content, user.id);
      loadData();
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (!post) return <Typography>Post not found</Typography>;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Button
        onClick={() => navigate(`/topics/${post.topic_id}`)}
        sx={{ mb: 2 }}
      >
        ← Back to Posts
      </Button>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          {post.title}
        </Typography>
        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" color="text.secondary">
            Posted by {post.creator.username} on{" "}
            {new Date(post.created_at).toLocaleDateString()}
          </Typography>
        </Box>
        <Typography variant="body1" paragraph>
          {post.content}
        </Typography>
      </Paper>

      <CommentSection comments={comments} onAddComment={handleAddComment} />
    </Container>
  );
};

export default PostViewPage;
