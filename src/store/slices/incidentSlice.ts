import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Incident {
  id: string;
  title: string;
  description: string;
  customerId: string;
  propertyId: string;
  reportedBy: string;
  assignedTo: string;
  status: 'open' | 'in_progress' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export interface IncidentState {
  incidents: Incident[];
  currentIncident: Incident | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: IncidentState = {
  incidents: [],
  currentIncident: null,
  isLoading: false,
  error: null,
};

const incidentSlice = createSlice({
  name: 'incidents',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setIncidents: (state, action: PayloadAction<Incident[]>) => {
      state.incidents = action.payload;
      state.error = null;
    },
    addIncident: (state, action: PayloadAction<Incident>) => {
      state.incidents.push(action.payload);
    },
    updateIncident: (state, action: PayloadAction<Incident>) => {
      const index = state.incidents.findIndex(i => i.id === action.payload.id);
      if (index !== -1) {
        state.incidents[index] = action.payload;
      }
    },
    deleteIncident: (state, action: PayloadAction<string>) => {
      state.incidents = state.incidents.filter(i => i.id !== action.payload);
    },
    setCurrentIncident: (state, action: PayloadAction<Incident | null>) => {
      state.currentIncident = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setIncidents,
  addIncident,
  updateIncident,
  deleteIncident,
  setCurrentIncident,
  setError,
  clearError,
} = incidentSlice.actions;

export default incidentSlice.reducer;
