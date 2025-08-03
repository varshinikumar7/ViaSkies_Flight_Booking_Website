// src/components/LoginPage.jsx
import React, { useState } from 'react';
import {
  TextField, Button, Box, Typography, Card,
  CardContent, InputAdornment, IconButton, Paper, Avatar
} from '@mui/material';
import {
  Email, Lock, Visibility, VisibilityOff, Login
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/');
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f0f4f8', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Paper elevation={6} sx={{ p: 4, borderRadius: 4, width: '100%', maxWidth: 400 }}>
        <Box textAlign="center" mb={3}>
          <Avatar sx={{ bgcolor: '#1976d2', mx: 'auto', mb: 1 }}>
            <Login />
          </Avatar>
          <Typography variant="h5" fontWeight={600}>LOGIN</Typography>
        </Box>

        <CardContent>
          <TextField
            fullWidth
            margin="normal"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email />
                </InputAdornment>
              )
            }}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((prev) => !prev)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            onClick={handleLogin}
          >
            Login
          </Button>

          <Typography align="center" sx={{ mt: 2 }}>
            New user?{' '}
            <Button variant="text" onClick={() => navigate('/register')}>
              Register
            </Button>
          </Typography>
        </CardContent>
      </Paper>
    </Box>
  );
};

export default LoginPage;

