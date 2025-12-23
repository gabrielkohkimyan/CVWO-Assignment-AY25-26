import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
} from "@mui/material";
import { Topic } from "../types";

interface TopicCardProps {
  topic: Topic;
  onViewPosts: (topicId: number) => void;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic, onViewPosts }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {topic.title}
        </Typography>
        <Typography color="text.secondary" paragraph>
          {topic.description}
        </Typography>
        <Typography variant="caption" display="block">
          Created by: {topic.creator.username}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {new Date(topic.created_at).toLocaleDateString()}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => onViewPosts(topic.id)}>
          View Posts
        </Button>
      </CardActions>
    </Card>
  );
};

export default TopicCard;
