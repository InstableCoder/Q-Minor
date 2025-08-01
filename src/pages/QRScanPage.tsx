import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  CircularProgress,
  IconButton,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import { ArrowBack, QrCodeScanner, CheckCircle } from '@mui/icons-material';
import { motion } from 'framer-motion';

const QRScanPage: React.FC = () => {
  const navigate = useNavigate();
  const [scanStep, setScanStep] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [hospitalData, setHospitalData] = useState<any>(null);

  const steps = ['Scan QR Code', 'Hospital Info', 'Complete Booking'];

  const simulateQRScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setHospitalData({
        name: 'City General Hospital',
        address: '123 Medical Center Dr, Healthcare City',
        departments: ['General', 'Orthopedic', 'ENT', 'Cardiology'],
        logo: '🏥',
      });
      setIsScanning(false);
      setScanStep(1);
    }, 3000);
  };

  const proceedToBooking = () => {
    navigate('/patient/register', { 
      state: { 
        hospitalPreselected: true, 
        hospitalData 
      } 
    });
  };

  useEffect(() => {
    if (scanStep === 0) {
      const timer = setTimeout(() => {
        simulateQRScan();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [scanStep]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <IconButton
          onClick={() => navigate('/patient')}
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

        <Typography
          variant="h3"
          component="h1"
          textAlign="center"
          sx={{
            background: 'linear-gradient(45deg, #64B5F6, #90CAF9)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
            fontWeight: 700,
          }}
        >
          QR Code Scanner
        </Typography>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Stepper activeStep={scanStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {scanStep === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="glass-card" sx={{ textAlign: 'center' }}>
            <CardContent sx={{ p: 6 }}>
              <Box
                sx={{
                  width: 200,
                  height: 200,
                  borderRadius: '20px',
                  background: isScanning
                    ? 'linear-gradient(45deg, #64B5F6, #90CAF9)'
                    : 'rgba(100, 181, 246, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 4,
                  border: '3px dashed',
                  borderColor: isScanning ? 'transparent' : '#64B5F6',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                className={isScanning ? 'pulse-animation' : ''}
              >
                {isScanning ? (
                  <CircularProgress size={80} sx={{ color: 'white' }} />
                ) : (
                  <QrCodeScanner sx={{ fontSize: 80, color: '#64B5F6' }} />
                )}
                
                {isScanning && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: 'rgba(255, 255, 255, 0.8)',
                      animation: 'scan 2s linear infinite',
                    }}
                  />
                )}
              </Box>

              <Typography variant="h4" gutterBottom>
                {isScanning ? 'Scanning QR Code...' : 'Position QR Code in Frame'}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                {isScanning
                  ? 'Please wait while we process the hospital information'
                  : 'Align the QR code within the frame to automatically detect hospital details'}
              </Typography>

              {!isScanning && (
                <Button
                  variant="contained"
                  size="large"
                  onClick={simulateQRScan}
                  sx={{
                    background: 'linear-gradient(45deg, #64B5F6, #90CAF9)',
                    px: 4,
                    py: 1.5,
                  }}
                >
                  Simulate Scan
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {scanStep === 1 && hospitalData && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="glass-card">
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ textAlign: 'center', mb: 4 }}>
                <CheckCircle sx={{ fontSize: 80, color: '#4CAF50', mb: 2 }} />
                <Typography variant="h4" gutterBottom sx={{ color: '#4CAF50' }}>
                  QR Code Scanned Successfully!
                </Typography>
              </Box>

              <Box
                sx={{
                  background: 'rgba(76, 175, 80, 0.1)',
                  borderRadius: '16px',
                  p: 3,
                  mb: 4,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ fontSize: '2rem', mr: 2 }}>{hospitalData.logo}</Box>
                  <Box>
                    <Typography variant="h5" fontWeight="bold">
                      {hospitalData.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {hospitalData.address}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                  Available Departments:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {hospitalData.departments.map((dept: string, index: number) => (
                    <Box
                      key={index}
                      sx={{
                        background: 'rgba(255, 255, 255, 0.5)',
                        borderRadius: '20px',
                        px: 2,
                        py: 0.5,
                        fontSize: '0.875rem',
                        fontWeight: 500,
                      }}
                    >
                      {dept}
                    </Box>
                  ))}
                </Box>
              </Box>

              <Box sx={{ textAlign: 'center' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={proceedToBooking}
                  sx={{
                    background: 'linear-gradient(45deg, #4CAF50, #8BC34A)',
                    px: 6,
                    py: 2,
                    fontSize: '1.1rem',
                  }}
                >
                  Continue to Booking
                </Button>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <style jsx>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: calc(100% - 4px); }
        }
      `}</style>
    </Container>
  );
};

export default QRScanPage;