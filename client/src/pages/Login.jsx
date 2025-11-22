import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  FormControl,
  FormLabel,
  Input,
  Typography,
} from '@mui/joy';
import { loginSuccess } from '../store/AuthSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock authentication - in production, this would call an API
    if (email === 'admin@vis.com' && password === 'admin123') {
      dispatch(
        loginSuccess({
          user: { email, name: 'Admin User' },
          token: 'mock-token',
          role: 'admin',
        })
      );
      navigate('/admin/dashboard');
    } else if (email && password) {
      // Regular user login
      dispatch(
        loginSuccess({
          user: { email, name: email.split('@')[0] },
          token: 'mock-token',
          role: 'user',
        })
      );
      navigate('/');
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        bgcolor: 'background.body',
        p: 2,
      }}
    >
      <Card sx={{ width: 400, p: 4 }}>
        <Typography level="h2" sx={{ mb: 3, textAlign: 'center' }}>
          Sign In
        </Typography>
        <form onSubmit={handleSubmit}>
          <FormControl sx={{ mb: 2 }}>
            <FormLabel>Email</FormLabel>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormControl>
          <FormControl sx={{ mb: 3 }}>
            <FormLabel>Password</FormLabel>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormControl>
          <Button type="submit" fullWidth size="lg">
            Sign In
          </Button>
        </form>
        <Typography level="body-sm" sx={{ mt: 2, textAlign: 'center' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'inherit', textDecoration: 'underline' }}>
            Sign up
          </Link>
        </Typography>
        <Typography level="body-sm" sx={{ mt: 2, textAlign: 'center', color: 'text.secondary' }}>
          Admin: admin@vis.com / admin123
        </Typography>
      </Card>
    </Box>
  );
};

export default Login;

