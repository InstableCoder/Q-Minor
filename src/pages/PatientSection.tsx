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
  IconButton,
} from '@mui/material';
import { QrCodeScanner, PersonAdd, ArrowBack } from '@mui/icons-material';
import { motion } from 'framer-motion';

const PatientSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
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
              background: 'linear-gradient(45deg, #FF8A65, #81C784)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
              fontWeight: 700,
            }}
          >
            Patient Portal
          </Typography>
          <Typography variant="h6" textAlign="center" color="text.secondary" sx={{ mb: 4 }}>
            Choose your preferred way to book an appointment
          </Typography>
        </motion.div>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <Card
              className="glass-card"
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 16px 48px 0 rgba(31, 38, 135, 0.4)',
                },
              }}
              onClick={() => navigate('/patient/qr-scan')}
            >
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #64B5F6, #90CAF9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    color: 'white',
                  }}
                  className="floating-element"
                >
                  <QrCodeScanner sx={{ fontSize: 50 }} />
                </Box>
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  QR Code Scan
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Scan the QR code at your hospital or from our website to automatically
                  fetch hospital information and streamline your booking process.
                </Typography>
                <Box
                  sx={{
                    background: 'rgba(100, 181, 246, 0.1)',
                    borderRadius: '12px',
                    p: 2,
                    mb: 3,
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#1976d2' }}>
                    ✨ Fastest way to book
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Hospital info auto-filled
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(45deg, #64B5F6, #90CAF9)',
                    px: 4,
                    py: 1.5,
                  }}
                >
                  Scan QR Code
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
            whileHover={{ scale: 1.05 }}
          >
            <Card
              className="glass-card"
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 16px 48px 0 rgba(31, 38, 135, 0.4)',
                },
              }}
              onClick={() => navigate('/patient/register')}
            >
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #FF8A65, #FFB74D)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    color: 'white',
                  }}
                  className="floating-element"
                >
                  <PersonAdd sx={{ fontSize: 50 }} />
                </Box>
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  Online Registration
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Complete step-by-step registration by selecting your hospital,
                  OPD, doctor, and preferred appointment time manually.
                </Typography>
                <Box
                  sx={{
                    background: 'rgba(255, 138, 101, 0.1)',
                    borderRadius: '12px',
                    p: 2,
                    mb: 3,
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#FF8A65' }}>
                    🎯 Full control over selection
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Choose everything manually
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(45deg, #FF8A65, #FFB74D)',
                    px: 4,
                    py: 1.5,
                  }}
                >
                  Start Registration
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Box
          sx={{
            mt: 6,
            p: 4,
            borderRadius: '20px',
            background: 'rgba(129, 199, 132, 0.1)',
            border: '1px solid rgba(129, 199, 132, 0.2)',
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ color: '#2E7D32', fontWeight: 600 }}>
            💡 Pro Tip
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Both methods will generate a token and send real-time notifications when it's your turn.
            Choose QR scanning for speed or online registration for full control!
          </Typography>
        </Box>
      </motion.div>
    </Container>
  );
};

export default PatientSection;