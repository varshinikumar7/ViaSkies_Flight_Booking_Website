//components/RegisterPage.jsx
import React, { useState } from 'react';
import {
  TextField, Button, Box, Typography, Paper, InputAdornment, IconButton, Avatar
} from '@mui/material';
import { Email, Lock, Person, Visibility, VisibilityOff, AppRegistration } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    try {
      const res = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/');
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Server error');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f9fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Paper elevation={6} sx={{ p: 4, borderRadius: 4, width: '100%', maxWidth: 400 }}>
        <Box textAlign="center" mb={3}>
          <Avatar sx={{ bgcolor: '#1976d2', mx: 'auto', mb: 1 }}>
            <AppRegistration />
          </Avatar>
          <Typography variant="h5" fontWeight={600}>REGISTER</Typography>
        </Box>

        <TextField
          fullWidth margin="normal" label="Name"
          value={name} onChange={(e) => setName(e.target.value)}
          InputProps={{
            startAdornment: <InputAdornment position="start"><Person /></InputAdornment>
          }}
        />
        <TextField
          fullWidth margin="normal" label="Email"
          value={email} onChange={(e) => setEmail(e.target.value)}
          InputProps={{
            startAdornment: <InputAdornment position="start"><Email /></InputAdornment>
          }}
        />
        <TextField
          fullWidth margin="normal" label="Password"
          type={showPassword ? 'text' : 'password'}
          value={password} onChange={(e) => setPassword(e.target.value)}
          InputProps={{
            startAdornment: <InputAdornment position="start"><Lock /></InputAdornment>,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }}
        />

        <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleRegister}>Register</Button>

        <Typography align="center" sx={{ mt: 2 }}>
          Already have an account?{' '}
          <Button variant="text" onClick={() => navigate('/login')}>Login</Button>
        </Typography>
      </Paper>
    </Box>
  );
};

export default RegisterPage;
