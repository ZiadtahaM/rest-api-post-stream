import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchPost, fetchComments } from '../api';
import type { Post, Comment } from '../types';
import { 
  Container, 
  Typography, 
  Paper, 
  CircularProgress, 
  Divider, 
  List, 
  ListItem, 
  ListItemText, 
  Button,
  Box
} from '@mui/material';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!id) return;
        const postId = parseInt(id, 10);
        const [postData, commentsData] = await Promise.all([
          fetchPost(postId),
          fetchComments(postId)
        ]);
        setPost(postData);
        setComments(commentsData);
      } catch (err) {
        setError('Failed to fetch post details');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error || !post) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography color="error">{error || 'Post not found'}</Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Back to Posts
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Button component={Link} to="/" sx={{ mb: 3 }}>
        &larr; Back to Posts
      </Button>
      
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h3" gutterBottom>
          {post.title}
        </Typography>
        <Typography variant="body1" paragraph>
          {post.body}
        </Typography>
      </Paper>

      <Typography variant="h5" gutterBottom>
        Comments
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <List>
        {comments.map((comment) => (
          <ListItem key={comment.id} alignItems="flex-start" sx={{ bgcolor: 'background.paper', mb: 1, borderRadius: 1 }}>
            <ListItemText
              primary={
                <Typography variant="subtitle1" fontWeight="bold">
                  {comment.name}
                </Typography>
              }
              secondary={
                <Box component="span" sx={{ display: 'block' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {comment.email}
                  </Typography>
                  <Typography variant="body2">
                    {comment.body}
                  </Typography>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default PostDetail;
