import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Divider,
  IconButton,
} from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import { Comment } from "../types";
import { useAuth } from "../contexts/AuthContext";

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
  onEditComment?: (commentId: number, content: string) => void;
  onDeleteComment?: (commentId: number) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({
  comments,
  onAddComment,
  onEditComment,
  onDeleteComment,
}) => {
  const [newComment, setNewComment] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState("");
  const { user } = useAuth();

  const handleSubmit = () => {
    if (newComment.trim()) {
      onAddComment(newComment);
      setNewComment("");
    }
  };

  const handleEdit = (comment: Comment) => {
    setEditingId(comment.id);
    setEditContent(comment.content);
  };

  const handleSaveEdit = (commentId: number) => {
    if (onEditComment && editContent.trim()) {
      onEditComment(commentId, editContent);
      setEditingId(null);
      setEditContent("");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditContent("");
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Comments ({comments.length})
      </Typography>

      {/* Add Comment Form */}
      {user && (
        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            variant="outlined"
          />
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{ mt: 1 }}
            disabled={!newComment.trim()}
          >
            Post Comment
          </Button>
        </Box>
      )}

      <Divider sx={{ mb: 2 }} />

      {/* Comments List */}
      {comments.map((comment) => (
        <Paper key={comment.id} sx={{ p: 2, mb: 2 }}>
          {editingId === comment.id ? (
            <Box>
              <TextField
                fullWidth
                multiline
                rows={3}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                variant="outlined"
              />
              <Box sx={{ mt: 1 }}>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => handleSaveEdit(comment.id)}
                  sx={{ mr: 1 }}
                >
                  Save
                </Button>
                <Button size="small" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </Box>
            </Box>
          ) : (
            <>
              <Typography variant="body1" paragraph>
                {comment.content}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {comment.creator.username} •{" "}
                    {new Date(comment.created_at).toLocaleDateString()}
                  </Typography>
                </Box>
                {user && user.id === comment.created_by && (
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleEdit(comment)}
                      sx={{ mr: 1 }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => onDeleteComment?.(comment.id)}
                      color="error"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                )}
              </Box>
            </>
          )}
        </Paper>
      ))}

      {comments.length === 0 && (
        <Typography color="text.secondary" sx={{ textAlign: "center", py: 3 }}>
          No comments yet. Be the first to comment!
        </Typography>
      )}
    </Box>
  );
};

export default CommentSection;
