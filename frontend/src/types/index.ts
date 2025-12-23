export interface User {
  id: number;
  username: string;
  created_at: string;
}

export interface Topic {
  id: number;
  title: string;
  description: string;
  created_by: number;
  creator: User;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: number;
  topic_id: number;
  title: string;
  content: string;
  created_by: number;
  creator: User;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  post_id: number;
  parent_comment_id?: number;
  content: string;
  created_by: number;
  creator: User;
  replies?: Comment[];
  created_at: string;
  updated_at: string;
}

export interface LoginRequest {
  username: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}
