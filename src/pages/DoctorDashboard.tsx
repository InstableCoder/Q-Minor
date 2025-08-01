import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  LinearProgress,
} from '@mui/material';
import {
  ArrowBack,
  Person,
  CheckCircle,
  Schedule,
  Notifications,
  Phone,
  Email,
  LocalHospital,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const DoctorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const waitingPatients = state.patients.filter(p => p.status === 'waiting');
  const inCheckupPatients = state.patients.filter(p => p.status === 'in-checkup');
  const completedPatients = state.patients.filter(p => p.status === 'done');

  const handlePatientAction = (patientId: string, action: 'start' | 'complete') => {
    if (action === 'start') {
      dispatch({
        type: 'UPDATE_PATIENT_STATUS',
        payload: { id: patientId, status: 'in-checkup' },
      });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: `Patient consultation started`,
      });
    } else if (action === 'complete') {
      dispatch({
        type: 'UPDATE_PATIENT_STATUS',
        payload: { id: patientId, status: 'done' },
      });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: `Patient consultation completed. Next patient notified.`,
      });
    }
  };

  const openPatientDetails = (patient: any) => {
    setSelectedPatient(patient);
    setDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'warning';
      case 'in-checkup':
        return 'info';
      case 'done':
        return 'success';
      default:
        return 'default';
    }
  };

  const currentTime = new Date().toLocaleTimeString();
  const currentDate = new Date().toLocaleDateString();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <IconButton
          onClick={() => navigate('/doctor')}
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
            variant="h3"
            component="h1"
            sx={{
              background: 'linear-gradient(45deg, #81C784, #A5D6A7)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
              fontWeight: 700,
            }}
          >
            Doctor Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Dr. Sarah Johnson - Orthopedic Specialist
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {currentDate} • {currentTime}
          </Typography>
        </motion.div>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="glass-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #FFB74D, #FFA726)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                    color: 'white',
                  }}
                >
                  <Schedule />
                </Box>
                <Typography variant="h4" fontWeight="bold" color="#FF8A65">
                  {waitingPatients.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Waiting
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="glass-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #64B5F6, #42A5F5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                    color: 'white',
                  }}
                >
                  <Person />
                </Box>
                <Typography variant="h4" fontWeight="bold" color="#2196F3">
                  {inCheckupPatients.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  In Checkup
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="glass-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #81C784, #66BB6A)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                    color: 'white',
                  }}
                >
                  <CheckCircle />
                </Box>
                <Typography variant="h4" fontWeight="bold" color="#4CAF50">
                  {completedPatients.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Completed
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="glass-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #E57373, #F06292)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                    color: 'white',
                  }}
                >
                  <Notifications />
                </Box>
                <Typography variant="h4" fontWeight="bold" color="#E91E63">
                  {state.notifications.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Notifications
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Patient Queue */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <Card className="glass-card">
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Patient Queue
            </Typography>
            
            {state.patients.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6" color="text.secondary">
                  No patients in queue
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  New appointments will appear here automatically
                </Typography>
              </Box>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Token #</TableCell>
                      <TableCell>Patient</TableCell>
                      <TableCell>Age/Gender</TableCell>
                      <TableCell>Time</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {state.patients.map((patient, index) => (
                      <TableRow
                        key={patient.id}
                        sx={{
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          },
                        }}
                      >
                        <TableCell>
                          <Chip
                            label={`#${patient.tokenNumber.toString().padStart(3, '0')}`}
                            color="primary"
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ mr: 2, bgcolor: '#FF8A65' }}>
                              {patient.name.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight="600">
                                {patient.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {patient.contact}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {patient.age} / {patient.gender}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {patient.time}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={patient.status.replace('-', ' ')}
                            color={getStatusColor(patient.status) as any}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => openPatientDetails(patient)}
                            >
                              View
                            </Button>
                            {patient.status === 'waiting' && (
                              <Button
                                size="small"
                                variant="contained"
                                color="primary"
                                onClick={() => handlePatientAction(patient.id, 'start')}
                              >
                                Start
                              </Button>
                            )}
                            {patient.status === 'in-checkup' && (
                              <Button
                                size="small"
                                variant="contained"
                                color="success"
                                onClick={() => handlePatientAction(patient.id, 'complete')}
                              >
                                Complete
                              </Button>
                            )}
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Patient Details Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ mr: 2, bgcolor: '#FF8A65' }}>
              {selectedPatient?.name?.charAt(0)}
            </Avatar>
            Patient Details
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedPatient && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Name
                </Typography>
                <Typography variant="body1" fontWeight="600">
                  {selectedPatient.name}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Token Number
                </Typography>
                <Typography variant="body1" fontWeight="600">
                  #{selectedPatient.tokenNumber.toString().padStart(3, '0')}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Age / Gender
                </Typography>
                <Typography variant="body1" fontWeight="600">
                  {selectedPatient.age} / {selectedPatient.gender}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Contact
                </Typography>
                <Typography variant="body1" fontWeight="600">
                  {selectedPatient.contact}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">
                  Appointment Time
                </Typography>
                <Typography variant="body1" fontWeight="600">
                  {selectedPatient.date} at {selectedPatient.time}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">
                  Status
                </Typography>
                <Chip
                  label={selectedPatient.status.replace('-', ' ')}
                  color={getStatusColor(selectedPatient.status) as any}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default DoctorDashboard;