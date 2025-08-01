import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
} from '@mui/material';
import {
  Person,
  LocalHospital,
  QrCodeScanner,
  Schedule,
  Notifications,
  Security,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    { icon: <QrCodeScanner />, title: 'QR Code Scanning', desc: 'Quick check-in with QR codes' },
    { icon: <Schedule />, title: 'Smart Scheduling', desc: 'AI-powered appointment booking' },
    { icon: <Notifications />, title: 'Real-time Alerts', desc: 'Get notified when it\'s your turn' },
    { icon: <Security />, title: 'Secure & Private', desc: 'Your data is protected' },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="lg">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              background: 'linear-gradient(45deg, #FF8A65, #81C784)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
              fontWeight: 800,
            }}
          >
            Q~Minor
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
            Smart Healthcare Booking System
          </Typography>
          <Chip
            label="Next-Gen Healthcare"
            sx={{
              background: 'linear-gradient(45deg, #FF8A65, #81C784)',
              color: 'white',
              fontWeight: 600,
              px: 2,
            }}
          />
        </Box>
      </motion.div>

      {/* Main Action Cards */}
      <Grid container spacing={4} sx={{ mb: 8 }}>
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card
              className="glass-card pulse-animation"
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 16px 48px 0 rgba(31, 38, 135, 0.4)',
                },
              }}
              onClick={() => navigate('/patient')}
            >
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #FF8A65, #FFB74D)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    color: 'white',
                  }}
                >
                  <Person sx={{ fontSize: 40 }} />
                </Box>
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  For Patients
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Book appointments, scan QR codes, and get real-time notifications
                  about your healthcare visits.
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(45deg, #FF8A65, #FFB74D)',
                    px: 4,
                    py: 1.5,
                  }}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card
              className="glass-card pulse-animation"
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 16px 48px 0 rgba(31, 38, 135, 0.4)',
                },
              }}
              onClick={() => navigate('/doctor')}
            >
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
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
                  <LocalHospital sx={{ fontSize: 40 }} />
                </Box>
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  For Doctors
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Manage patient queues, update consultation status, and streamline
                  your practice workflow.
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(45deg, #81C784, #A5D6A7)',
                    px: 4,
                    py: 1.5,
                  }}
                >
                  Access Dashboard
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Typography variant="h3" textAlign="center" gutterBottom sx={{ mb: 4 }}>
          Why Choose Q~Minor?
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <Card className="glass-card" sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'linear-gradient(45deg, #64B5F6, #90CAF9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2,
                        color: 'white',
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" gutterBottom fontWeight="bold">
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
      </Container>
    </Box>
  );
};

export default HomePage;