import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
} from "@mui/material";
import { Post } from "../types";

interface PostCardProps {
  post: Post;
  onViewPost: (postId: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onViewPost }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {post.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          {post.content.substring(0, 150)}
          {post.content.length > 150 ? "..." : ""}
        </Typography>
        <Typography variant="caption" display="block">
          Posted by: {post.creator.username}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {new Date(post.created_at).toLocaleDateString()}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => onViewPost(post.id)}>
          View Details
        </Button>
      </CardActions>
    </Card>
  );
};

export default PostCard;
