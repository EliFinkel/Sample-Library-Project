import React from 'react';
import { Typography, Paper, Box, Button, Grid } from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        Welcome to the Library Management System
      </Typography>
      
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Features Available:
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Search & Check Out Materials
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Search for books, CDs, DVDs by title, author, ISBN, or call number. 
                Check out available items and reserve materials that are currently on loan.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button variant="outlined" component={Link} to="/browse">
                  Browse All
                </Button>
                <Button variant="outlined" component={Link} to="/search">
                  Search
                </Button>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Account Management
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                {user ? 'Manage your account information and view your checked-out items.' 
                      : 'Create an account to start checking out library materials.'}
              </Typography>
              {user ? (
                <Button variant="outlined" component={Link} to="/account">
                  My Account
                </Button>
              ) : (
                <Button variant="outlined" component={Link} to="/register">
                  Create Account
                </Button>
              )}
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Renew & Manage Items
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Renew checked-out materials within 5 days of due date and manage your reservations.
              </Typography>
              {user ? (
                <Button variant="outlined" component={Link} to="/checked-out">
                  My Items
                </Button>
              ) : (
                <Button variant="outlined" component={Link} to="/login">
                  Login Required
                </Button>
              )}
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Library Rules
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • Maximum 5 items per user (2 if 3+ late returns)
                <br />
                • 21-day checkout period
                <br />
                • $0.50 per day late fee
                <br />
                • Email reminders 3 days before due date
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Home;