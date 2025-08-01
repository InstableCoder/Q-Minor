import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  TextField,
  IconButton,
} from '@mui/material';
import { ArrowBack, Login, Dashboard } from '@mui/icons-material';
import { motion } from 'framer-motion';

const DoctorSection: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simulate doctor login
    navigate('/doctor/dashboard');
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <IconButton
          onClick={() => navigate('/')}
          sx={{
            mb: 2,
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            '&:hover': {
              background: 'rgba(255, 255, 255, 0.3)',
            },
          }}
        >
          <ArrowBack />
        </IconButton>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            variant="h2"
            component="h1"
            textAlign="center"
            sx={{
              background: 'linear-gradient(45deg, #81C784, #A5D6A7)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
              fontWeight: 700,
            }}
          >
            Doctor Portal
          </Typography>
          <Typography variant="h6" textAlign="center" color="text.secondary" sx={{ mb: 4 }}>
            Access your patient dashboard
          </Typography>
        </motion.div>
      </Box>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className="glass-card">
          <CardContent sx={{ p: 6 }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: 'linear-gradient(45deg, #81C784, #A5D6A7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                  color: 'white',
                }}
              >
                <Dashboard sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h4" gutterBottom fontWeight="bold">
                Welcome Doctor
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Please login to access your patient dashboard
              </Typography>
            </Box>

            <Box sx={{ mb: 4 }}>
              <TextField
                fullWidth
                label="Doctor ID / Email"
                variant="outlined"
                sx={{ mb: 3 }}
                defaultValue="dr.johnson@hospital.com"
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                sx={{ mb: 3 }}
                defaultValue="password123"
              />
            </Box>

            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleLogin}
              startIcon={<Login />}
              sx={{
                background: 'linear-gradient(45deg, #81C784, #A5D6A7)',
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 600,
              }}
            >
              Login to Dashboard
            </Button>

            <Box
              sx={{
                mt: 4,
                p: 3,
                borderRadius: '12px',
                background: 'rgba(129, 199, 132, 0.1)',
                border: '1px solid rgba(129, 199, 132, 0.2)',
                textAlign: 'center',
              }}
            >
              <Typography variant="body2" sx={{ color: '#2E7D32', fontWeight: 600 }}>
                💡 Demo Access
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Use the pre-filled credentials above for demo access
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  );
};

export default DoctorSection;