import React from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Stack,
  IconButton,
  Avatar,
  Menu,
  MenuItem
} from '@mui/material';
import FlightIcon from '@mui/icons-material/Flight';
import HotelIcon from '@mui/icons-material/Hotel';
import InfoIcon from '@mui/icons-material/Info';
import LoginIcon from '@mui/icons-material/Login';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate   = useNavigate();
  const location   = useLocation();
  const user       = JSON.parse(localStorage.getItem('user'));
  const isLoggedIn = Boolean(user);

  /* ---------- avatar menu ---------- */
  const [anchorEl, setAnchorEl] = React.useState(null);
  const openMenu   = (e) => setAnchorEl(e.currentTarget);
  const closeMenu  = () => setAnchorEl(null);

  const logout = () => {
    localStorage.removeItem('user');
    closeMenu();
    navigate('/');
    window.location.reload();
  };
  /* --------------------------------- */

  /* which nav tab is active? */
  const pathname = location.pathname;
  const isActive = (path) => pathname === path;

  return (
    <AppBar position="fixed" elevation={1} sx={{ backgroundColor: '#fcfcfc', color: '#000' }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: 4 }}>

        {/* --------- logo --------- */}
        <Box display="flex" alignItems="center" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <img src="viaSkieslogo.png" alt="logo" style={{ height: 50, marginRight: 10 }} />
          
        </Box>

        {/* --------- centre nav --------- */}
        <Stack direction="row" spacing={3} alignItems="center">
          <Button
            startIcon={<FlightIcon />}
            variant={isActive('/') ? 'contained' : 'text'}
            sx={{
              ...(isActive('/') && { backgroundColor: '#e53935', color: '#fff' }),
              textTransform: 'none',
              fontWeight: 'bold'
            }}
            onClick={() => navigate('/')}
          >
            Flights
          </Button>

          <Button
            startIcon={<HotelIcon />}
            variant={isActive('/hotels') ? 'contained' : 'text'}
            sx={{
              ...(isActive('/hotels') && { backgroundColor: '#e53935', color: '#fff' }),
              textTransform: 'none',
              fontWeight: 'bold',
              color: isActive('/hotels') ? '#fff' : '#000'
            }}
            onClick={() => navigate('/hotels')}
          >
            Hotels
          </Button>

          <Button
            startIcon={<InfoIcon />}
            variant={isActive('/about') ? 'contained' : 'text'}
            sx={{
              ...(isActive('/about') && { backgroundColor: '#e53935', color: '#fff' }),
              textTransform: 'none',
              fontWeight: 'bold',
              color: isActive('/about') ? '#fff' : '#000'
            }}
            onClick={() => navigate('/about')}
          >
            About&nbsp;Us
          </Button>
        </Stack>

        {/* --------- right side (login / avatar) --------- */}
        {!isLoggedIn ? (
          <Button
            startIcon={<LoginIcon />}
            variant="contained"
            sx={{ backgroundColor: '#e53935', textTransform: 'none', fontWeight: 'bold' }}
            onClick={() => navigate('/login')}
          >
            Login&nbsp;/&nbsp;Register
          </Button>
        ) : (
          <>
            <IconButton onClick={openMenu}>
              <Avatar sx={{ bgcolor: '#1976d2' }}>
                {user.name?.[0]?.toUpperCase() || 'U'}
              </Avatar>
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
              <MenuItem onClick={() => { closeMenu(); navigate('/profile'); }}>
                My&nbsp;Profile
              </MenuItem>
              <MenuItem onClick={logout}>Logout</MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
