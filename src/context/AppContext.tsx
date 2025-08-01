import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  contact: string;
  hospital: string;
  opd: string;
  doctor: string;
  date: string;
  time: string;
  tokenNumber: number;
  status: 'waiting' | 'in-checkup' | 'done';
  queuePosition: number;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  hospital: string;
  opd: string;
  availableTimes: string[];
}

interface AppState {
  patients: Patient[];
  doctors: Doctor[];
  currentUser: Patient | null;
  notifications: string[];
  currentTokenNumber: number;
}

type AppAction = 
  | { type: 'ADD_PATIENT'; payload: Omit<Patient, 'id' | 'tokenNumber' | 'status' | 'queuePosition'> }
  | { type: 'UPDATE_PATIENT_STATUS'; payload: { id: string; status: Patient['status'] } }
  | { type: 'SET_CURRENT_USER'; payload: Patient }
  | { type: 'ADD_NOTIFICATION'; payload: string }
  | { type: 'CLEAR_NOTIFICATIONS' }
  | { type: 'NEXT_TOKEN' };

const initialState: AppState = {
  patients: [],
  doctors: [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialization: 'Orthopedic',
      hospital: 'City General Hospital',
      opd: 'Orthopedic',
      availableTimes: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialization: 'General Medicine',
      hospital: 'City General Hospital',
      opd: 'General',
      availableTimes: ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
    },
    {
      id: '3',
      name: 'Dr. Emily Rodriguez',
      specialization: 'ENT Specialist',
      hospital: 'Metro Medical Center',
      opd: 'ENT',
      availableTimes: ['09:30', '10:30', '11:30', '14:30', '15:30', '16:30'],
    },
  ],
  currentUser: null,
  notifications: [],
  currentTokenNumber: 1,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({ state: initialState, dispatch: () => {} });

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_PATIENT':
      const newPatient: Patient = {
        ...action.payload,
        id: Date.now().toString(),
        tokenNumber: state.currentTokenNumber,
        status: 'waiting',
        queuePosition: state.patients.filter(p => p.status === 'waiting').length + 1,
      };
      return {
        ...state,
        patients: [...state.patients, newPatient],
        currentTokenNumber: state.currentTokenNumber + 1,
      };
    
    case 'UPDATE_PATIENT_STATUS':
      return {
        ...state,
        patients: state.patients.map(patient =>
          patient.id === action.payload.id
            ? { ...patient, status: action.payload.status }
            : patient
        ),
      };
    
    case 'SET_CURRENT_USER':
      return {
        ...state,
        currentUser: action.payload,
      };
    
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      };
    
    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: [],
      };
    
    default:
      return state;
  }
}

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppContextProvider');
  }
  return context;
};