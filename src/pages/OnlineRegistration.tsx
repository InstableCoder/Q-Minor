import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Grid,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  Chip,
} from '@mui/material';
import { ArrowBack, Person, LocalHospital, Schedule } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const OnlineRegistration: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, dispatch } = useAppContext();
  
  const isHospitalPreselected = location.state?.hospitalPreselected || false;
  const preselectedHospital = location.state?.hospitalData;

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    contact: '',
    hospital: isHospitalPreselected ? preselectedHospital?.name || '' : '',
    opd: '',
    doctor: '',
    date: '',
    time: '',
  });

  const steps = ['Personal Info', 'Hospital & OPD', 'Doctor & Schedule'];

  const hospitals = [
    'City General Hospital',
    'Metro Medical Center',
    'Regional Healthcare Hub',
    'Community Care Center',
  ];

  const opds = ['General', 'Orthopedic', 'ENT', 'Cardiology', 'Dermatology', 'Neurology'];

  const availableDoctors = state.doctors.filter(
    (doctor) =>
      doctor.hospital === formData.hospital && doctor.opd === formData.opd
  );

  const selectedDoctor = state.doctors.find((d) => d.name === formData.doctor);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    dispatch({
      type: 'ADD_PATIENT',
      payload: {
        name: formData.name,
        age: parseInt(formData.age),
        gender: formData.gender,
        contact: formData.contact,
        hospital: formData.hospital,
        opd: formData.opd,
        doctor: formData.doctor,
        date: formData.date,
        time: formData.time,
      },
    });

    navigate('/patient/token');
  };

  const isStepValid = () => {
    switch (activeStep) {
      case 0:
        return formData.name && formData.age && formData.gender && formData.contact;
      case 1:
        return formData.hospital && formData.opd;
      case 2:
        return formData.doctor && formData.date && formData.time;
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Person sx={{ mr: 2, color: '#FF8A65' }} />
              <Typography variant="h5" fontWeight="bold">
                Personal Information
              </Typography>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Gender</InputLabel>
                  <Select
                    value={formData.gender}
                    label="Gender"
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                  >
                    <MenuItem value="Male">Male</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Contact Number"
                  value={formData.contact}
                  onChange={(e) => handleInputChange('contact', e.target.value)}
                  required
                />
              </Grid>
            </Grid>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <LocalHospital sx={{ mr: 2, color: '#81C784' }} />
              <Typography variant="h5" fontWeight="bold">
                Hospital & Department
              </Typography>
            </Box>
            
            {isHospitalPreselected && (
              <Box sx={{ mb: 3 }}>
                <Chip
                  label="Hospital auto-selected from QR scan"
                  color="success"
                  sx={{ mb: 2 }}
                />
              </Box>
            )}

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControl fullWidth required disabled={isHospitalPreselected}>
                  <InputLabel>Hospital</InputLabel>
                  <Select
                    value={formData.hospital}
                    label="Hospital"
                    onChange={(e) => handleInputChange('hospital', e.target.value)}
                  >
                    {hospitals.map((hospital) => (
                      <MenuItem key={hospital} value={hospital}>
                        {hospital}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth required>
                  <InputLabel>OPD Department</InputLabel>
                  <Select
                    value={formData.opd}
                    label="OPD Department"
                    onChange={(e) => handleInputChange('opd', e.target.value)}
                  >
                    {opds.map((opd) => (
                      <MenuItem key={opd} value={opd}>
                        {opd}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Schedule sx={{ mr: 2, color: '#64B5F6' }} />
              <Typography variant="h5" fontWeight="bold">
                Doctor & Schedule
              </Typography>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControl fullWidth required>
                  <InputLabel>Doctor</InputLabel>
                  <Select
                    value={formData.doctor}
                    label="Doctor"
                    onChange={(e) => handleInputChange('doctor', e.target.value)}
                  >
                    {availableDoctors.map((doctor) => (
                      <MenuItem key={doctor.id} value={doctor.name}>
                        {doctor.name} - {doctor.specialization}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Preferred Date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: new Date().toISOString().split('T')[0] }}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Time Slot</InputLabel>
                  <Select
                    value={formData.time}
                    label="Time Slot"
                    onChange={(e) => handleInputChange('time', e.target.value)}
                    disabled={!selectedDoctor}
                  >
                    {selectedDoctor?.availableTimes.map((time) => (
                      <MenuItem key={time} value={time}>
                        {time}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </motion.div>
        );

      default:
        return null;
    }
  };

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
            background: 'linear-gradient(45deg, #FF8A65, #FFB74D)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
            fontWeight: 700,
          }}
        >
          Book Appointment
        </Typography>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      <Card className="glass-card">
        <CardContent sx={{ p: 4 }}>
          {renderStepContent()}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              onClick={handleBack}
              disabled={activeStep === 0}
              sx={{ px: 4 }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={!isStepValid()}
              sx={{
                background: 'linear-gradient(45deg, #FF8A65, #FFB74D)',
                px: 4,
              }}
            >
              {activeStep === steps.length - 1 ? 'Generate Token' : 'Next'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default OnlineRegistration;