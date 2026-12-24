import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import moodReducer from './slices/moodSlice';
import journalReducer from './slices/journalSlice';
import chatReducer from './slices/chatSlice';
import resourceReducer from './slices/resourceSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    mood: moodReducer,
    journal: journalReducer,
    chat: chatReducer,
    resources: resourceReducer,
  },
});

export default store;
