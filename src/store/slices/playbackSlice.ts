import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Playback {
  id: string;
  customerId: string;
  propertyId: string;
  requestedBy: string;
  assignedTo: string;
  startTime: string;
  endTime: string;
  reason: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  images: string[];
  incidentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlaybackState {
  playbacks: Playback[];
  currentPlayback: Playback | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: PlaybackState = {
  playbacks: [],
  currentPlayback: null,
  isLoading: false,
  error: null,
};

const playbackSlice = createSlice({
  name: 'playbacks',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setPlaybacks: (state, action: PayloadAction<Playback[]>) => {
      state.playbacks = action.payload;
      state.error = null;
    },
    addPlayback: (state, action: PayloadAction<Playback>) => {
      state.playbacks.push(action.payload);
    },
    updatePlayback: (state, action: PayloadAction<Playback>) => {
      const index = state.playbacks.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.playbacks[index] = action.payload;
      }
    },
    deletePlayback: (state, action: PayloadAction<string>) => {
      state.playbacks = state.playbacks.filter(p => p.id !== action.payload);
    },
    setCurrentPlayback: (state, action: PayloadAction<Playback | null>) => {
      state.currentPlayback = action.payload;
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
  setPlaybacks,
  addPlayback,
  updatePlayback,
  deletePlayback,
  setCurrentPlayback,
  setError,
  clearError,
} = playbackSlice.actions;

export default playbackSlice.reducer;
