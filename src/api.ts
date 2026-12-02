import axios from 'axios';
import type { Post, Comment } from './types';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

export const fetchPosts = async (): Promise<Post[]> => {
  const response = await apiClient.get<Post[]>('/posts');
  return response.data;
};

export const fetchPost = async (id: number): Promise<Post> => {
  const response = await apiClient.get<Post>(`/posts/${id}`);
  return response.data;
};

export const fetchComments = async (postId: number): Promise<Comment[]> => {
  const response = await apiClient.get<Comment[]>(`/posts/${postId}/comments`);
  return response.data;
};
