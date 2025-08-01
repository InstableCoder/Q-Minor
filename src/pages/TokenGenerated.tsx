import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  LinearProgress,
  Grid,
  IconButton,
} from '@mui/material';
import {
  CheckCircle,
  Schedule,
  Person,
  LocalHospital,
  Notifications,
  Home,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const TokenGenerated: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const [progress, setProgress] = useState(0);

  const currentPatient = state.patients[state.patients.length - 1];
  const waitingPatients = state.patients.filter(p => p.status === 'waiting');
  const queuePosition = waitingPatients.findIndex(p => p.id === currentPatient?.id) + 1;

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 500);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const estimatedWaitTime = queuePosition * 15; // 15 minutes per patient

  if (!currentPatient) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h4" color="error">
          No token found. Please register first.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/patient')}
          sx={{ mt: 2 }}
        >
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Card className="glass-card" sx={{ textAlign: 'center', mb: 4 }}>
          <CardContent sx={{ p: 6 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <CheckCircle sx={{ fontSize: 100, color: '#4CAF50', mb: 2 }} />
            </motion.div>
            
            <Typography variant="h3" gutterBottom sx={{ color: '#4CAF50', fontWeight: 700 }}>
              Token Generated!
            </Typography>
            
            <Box
              sx={{
                display: 'inline-block',
                background: 'linear-gradient(45deg, #4CAF50, #8BC34A)',
                color: 'white',
                borderRadius: '20px',
                px: 4,
                py: 2,
                mb: 3,
                fontSize: '2rem',
                fontWeight: 700,
              }}
            >
              Token #{currentPatient.tokenNumber.toString().padStart(3, '0')}
            </Box>
            
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
              Your appointment has been confirmed
            </Typography>
            
            <Grid container spacing={2} sx={{ mb: 4 }}>
              <Grid item xs={6} sm={3}>
                <Chip
                  icon={<Person />}
                  label={`Position: ${queuePosition}`}
                  color="primary"
                  sx={{ width: '100%' }}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <Chip
                  icon={<Schedule />}
                  label={`~${estimatedWaitTime} min`}
                  color="warning"
                  sx={{ width: '100%' }}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <Chip
                  label={currentPatient.status.toUpperCase()}
                  color={currentPatient.status === 'waiting' ? 'info' : 'success'}
                  sx={{ width: '100%' }}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <Chip
                  icon={<Notifications />}
                  label="Alerts ON"
                  color="success"
                  sx={{ width: '100%' }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Card className="glass-card" sx={{ mb: 4 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Appointment Details
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Patient Name
                  </Typography>
                  <Typography variant="body1" fontWeight="600">
                    {currentPatient.name}
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Hospital
                  </Typography>
                  <Typography variant="body1" fontWeight="600">
                    {currentPatient.hospital}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Department
                  </Typography>
                  <Typography variant="body1" fontWeight="600">
                    {currentPatient.opd}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Doctor
                  </Typography>
                  <Typography variant="body1" fontWeight="600">
                    {currentPatient.doctor}
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Date & Time
                  </Typography>
                  <Typography variant="body1" fontWeight="600">
                    {currentPatient.date} at {currentPatient.time}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Contact
                  </Typography>
                  <Typography variant="body1" fontWeight="600">
                    {currentPatient.contact}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Card className="glass-card">
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" gutterBottom>
              Queue Progress
            </Typography>
            <Box sx={{ mb: 2 }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: 'rgba(0,0,0,0.1)',
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(45deg, #4CAF50, #8BC34A)',
                  },
                }}
              />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              We'll notify you when it's your turn. Please keep your phone nearby.
            </Typography>
            
            <Box sx={{ textAlign: 'center' }}>
              <Button
                variant="contained"
                startIcon={<Home />}
                onClick={() => navigate('/')}
                sx={{
                  background: 'linear-gradient(45deg, #FF8A65, #FFB74D)',
                  px: 4,
                  py: 1.5,
                }}
              >
                Back to Home
              </Button>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  );
};

export default TokenGenerated;