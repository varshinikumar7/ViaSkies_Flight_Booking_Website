import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider
} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import RoomIcon from '@mui/icons-material/Room';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const Footer = () => (
  <Box component="footer" sx={{ bgcolor: '#0D1B3E', color: '#E0E0E0',  pt: 6 }}>
    <Container maxWidth="lg">

      {/* -------- top row -------- */}
      <Grid container spacing={4}>
        {/* Brand */}
        <Grid item xs={12} md={3}>
          <Box display="flex" alignItems="center" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <img src="viaSkieslogo.png" alt="logo" style={{ height: 50, marginRight: 10 }} />
          
        </Box>
          <Typography variant="body2" paddingTop={2} sx={{ pr: 1 }}>
            Your one‑stop platform for cheap flights and curated hotels. Book and Fly ViaSkies
          </Typography>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12} sm={4} md={3} paddingLeft={8} >
          <Typography variant="subtitle1" fontWeight="bold" color="#fff" gutterBottom>
            Quick Links
          </Typography>
          {[
            { label: 'Flights',  href: '/' },
            { label: 'Hotels',   href: '/hotels' },
            { label: 'About Us', href: '/about' },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              underline="none"
              color="inherit"
              display="block"
              sx={{ py: .5, '&:hover': { color: '#8ab4f8' } }}
            >
              {link.label}
            </Link>
          ))}
        </Grid>


        {/* Reach us */}
        <Grid item xs={12} sm={4} md={3} paddingLeft={8}>
          <Typography variant="subtitle1" fontWeight="bold" color="#fff" gutterBottom>
            Reach&nbsp;Us
          </Typography>

          <Box display="flex" alignItems="flex-start" mb={1}>
            <RoomIcon fontSize="small" sx={{ mr: 1, mt: '2px' }} />
            <Typography variant="body2">
              2<sup>nd</sup> Floor, VGK complex, Govardhanagiri, Avadi
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" mb={1}>
            <PhoneIcon fontSize="small" sx={{ mr: 1 }} />
            <Typography variant="body2">+91 9025448701</Typography>
          </Box>

          <Box display="flex" alignItems="center">
            <EmailIcon fontSize="small" sx={{ mr: 1 }} />
            <Typography variant="body2">flightbooking@ViaSkies.com</Typography>
          </Box>
        </Grid>
      </Grid>

      {/* -------- divider & socials -------- */}
      <Divider sx={{ borderColor: '#223263', my: 4 }} />

      <Box display="flex" justifyContent="space-between" flexWrap="wrap" pb={4}>
        <Typography variant="body2">
          © {new Date().getFullYear()} ViaSkies — All Rights Reserved
        </Typography>

        <Box>
          {[
            { icon: <FacebookIcon />,  href: 'https://www.facebook.com' },
            { icon: <InstagramIcon />, href: 'https://www.instagram.com' },
            { icon: <TwitterIcon />,   href: 'https://twitter.com' },
            { icon: <LinkedInIcon />,  href: 'https://www.linkedin.com/in/varshini-k-765d/' },
          ].map((item, idx) => (
            <IconButton
              key={idx}
              component="a"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: '#E0E0E0', mx: .5, '&:hover': { color: '#8ab4f8' } }}
              size="large"
            >
              {item.icon}
            </IconButton>
          ))}
        </Box>
      </Box>
    </Container>
  </Box>
);

export default Footer;
