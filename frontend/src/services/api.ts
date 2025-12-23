import axios from "axios";
import { Topic, Post, Comment, LoginRequest, LoginResponse } from "../types";

const API_BASE_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth API
export const login = async (username: string): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/auth/login", { username });
  return response.data;
};

// Topic API
export const getAllTopics = async (): Promise<Topic[]> => {
  const response = await api.get<Topic[]>("/topics");
  return response.data;
};

export const getTopic = async (id: number): Promise<Topic> => {
  const response = await api.get<Topic>(`/topics/${id}`);
  return response.data;
};

export const createTopic = async (
  title: string,
  description: string,
  createdBy: number
): Promise<Topic> => {
  const response = await api.post<Topic>("/topics", {
    title,
    description,
    created_by: createdBy,
  });
  return response.data;
};

export const updateTopic = async (
  id: number,
  title: string,
  description: string,
  createdBy: number
): Promise<Topic> => {
  const response = await api.put<Topic>(`/topics/${id}`, {
    title,
    description,
    created_by: createdBy,
  });
  return response.data;
};

export const deleteTopic = async (
  id: number,
  userId: number
): Promise<void> => {
  await api.delete(`/topics/${id}?user_id=${userId}`);
};

// Post API
export const getPostsByTopic = async (topicId: number): Promise<Post[]> => {
  const response = await api.get<Post[]>(`/topics/${topicId}/posts`);
  return response.data;
};

export const getPost = async (id: number): Promise<Post> => {
  const response = await api.get<Post>(`/posts/${id}`);
  return response.data;
};

export const createPost = async (
  topicId: number,
  title: string,
  content: string,
  createdBy: number
): Promise<Post> => {
  const response = await api.post<Post>(`/topics/${topicId}/posts`, {
    title,
    content,
    created_by: createdBy,
  });
  return response.data;
};

export const updatePost = async (
  id: number,
  title: string,
  content: string,
  createdBy: number
): Promise<Post> => {
  const response = await api.put<Post>(`/posts/${id}`, {
    title,
    content,
    created_by: createdBy,
  });
  return response.data;
};

export const deletePost = async (id: number, userId: number): Promise<void> => {
  await api.delete(`/posts/${id}?user_id=${userId}`);
};

// Comment API
export const getCommentsByPost = async (postId: number): Promise<Comment[]> => {
  const response = await api.get<Comment[]>(`/posts/${postId}/comments`);
  return response.data;
};

export const createComment = async (
  postId: number,
  content: string,
  createdBy: number,
  parentCommentId?: number
): Promise<Comment> => {
  const response = await api.post<Comment>(`/posts/${postId}/comments`, {
    content,
    created_by: createdBy,
    parent_comment_id: parentCommentId,
  });
  return response.data;
};

export const updateComment = async (
  id: number,
  content: string,
  createdBy: number
): Promise<Comment> => {
  const response = await api.put<Comment>(`/comments/${id}`, {
    content,
    created_by: createdBy,
  });
  return response.data;
};

export const deleteComment = async (
  id: number,
  userId: number
): Promise<void> => {
  await api.delete(`/comments/${id}?user_id=${userId}`);
};
