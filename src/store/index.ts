import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import customerReducer from './slices/customerSlice';
import propertyReducer from './slices/propertySlice';
import userReducer from './slices/userSlice';
import incidentReducer from './slices/incidentSlice';
import playbackReducer from './slices/playbackSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    customers: customerReducer,
    properties: propertyReducer,
    users: userReducer,
    incidents: incidentReducer,
    playbacks: playbackReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
