import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppContextProvider } from './context/AppContext';
import { theme } from './theme/theme';
import HomePage from './pages/HomePage';
import PatientSection from './pages/PatientSection';
import DoctorSection from './pages/DoctorSection';
import QRScanPage from './pages/QRScanPage';
import OnlineRegistration from './pages/OnlineRegistration';
import TokenGenerated from './pages/TokenGenerated';
import DoctorDashboard from './pages/DoctorDashboard';
import Background3D from './components/Background3D';
import './App.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppContextProvider>
        <Router>
          <div className="app-container">
            <Background3D />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/patient" element={<PatientSection />} />
              <Route path="/doctor" element={<DoctorSection />} />
              <Route path="/patient/qr-scan" element={<QRScanPage />} />
              <Route path="/patient/register" element={<OnlineRegistration />} />
              <Route path="/patient/token" element={<TokenGenerated />} />
              <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            </Routes>
          </div>
        </Router>
      </AppContextProvider>
    </ThemeProvider>
  );
}

export default App;