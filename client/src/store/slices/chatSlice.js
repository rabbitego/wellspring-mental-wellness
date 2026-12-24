import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getApiErrorMessage } from '../../api/axios';

export const fetchChatSessions = createAsyncThunk('chat/fetchSessions', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/chat/sessions');
    return data;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const createChatSession = createAsyncThunk('chat/createSession', async (title = 'New conversation', { rejectWithValue }) => {
  try {
    const { data } = await api.post('/chat/sessions', { title });
    return data;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const fetchChatSession = createAsyncThunk('chat/fetchSession', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/chat/sessions/${id}`);
    return data;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const renameChatSession = createAsyncThunk('chat/renameSession', async ({ id, title }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/chat/sessions/${id}`, { title });
    return data.session;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const deleteChatSession = createAsyncThunk('chat/deleteSession', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/chat/sessions/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const sendChatMessage = createAsyncThunk('chat/sendMessage', async ({ sessionId, content }, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/chat/sessions/${sessionId}/messages`, { content });
    return data;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err, 'Could not send message.'));
  }
});

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    sessions: [],
    activeSession: null,
    geminiConfigured: true,
    loadingSessions: false,
    loadingMessages: false,
    sending: false,
    crisisAlert: null,
    error: null,
  },
  reducers: {
    clearCrisisAlert(state) {
      state.crisisAlert = null;
    },
    clearChatError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChatSessions.pending, (state) => {
        state.loadingSessions = true;
      })
      .addCase(fetchChatSessions.fulfilled, (state, action) => {
        state.loadingSessions = false;
        state.sessions = action.payload.sessions;
        state.geminiConfigured = action.payload.geminiConfigured;
      })
      .addCase(fetchChatSessions.rejected, (state, action) => {
        state.loadingSessions = false;
        state.error = action.payload;
      })
      .addCase(createChatSession.fulfilled, (state, action) => {
        const s = action.payload.session;
        state.activeSession = s;
        state.geminiConfigured = action.payload.geminiConfigured;
        state.crisisAlert = null;
        state.sessions.unshift({
          _id: s._id,
          title: s.title,
          messageCount: s.messages?.length || 0,
          lastMessagePreview: s.messages?.[0]?.content?.slice(0, 90) || '',
          lastMessageAt: s.lastMessageAt,
        });
      })
      .addCase(fetchChatSession.pending, (state) => {
        state.loadingMessages = true;
      })
      .addCase(fetchChatSession.fulfilled, (state, action) => {
        state.loadingMessages = false;
        state.activeSession = action.payload.session;
        state.geminiConfigured = action.payload.geminiConfigured;
        state.crisisAlert = null;
      })
      .addCase(fetchChatSession.rejected, (state, action) => {
        state.loadingMessages = false;
        state.error = action.payload;
      })
      .addCase(renameChatSession.fulfilled, (state, action) => {
        const updated = action.payload;
        if (state.activeSession?._id === updated._id) {
          state.activeSession.title = updated.title;
        }
        const item = state.sessions.find((s) => s._id === updated._id);
        if (item) item.title = updated.title;
      })
      .addCase(deleteChatSession.fulfilled, (state, action) => {
        state.sessions = state.sessions.filter((s) => s._id !== action.payload);
        if (state.activeSession?._id === action.payload) {
          state.activeSession = null;
        }
      })
      .addCase(sendChatMessage.pending, (state) => {
        state.sending = true;
        state.error = null;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.sending = false;
        const { session, crisisAlert } = action.payload;
        state.activeSession = session;
        if (crisisAlert) {
          state.crisisAlert = crisisAlert;
        }
        const idx = state.sessions.findIndex((s) => s._id === session._id);
        const last = session.messages?.[session.messages.length - 1];
        const summary = {
          _id: session._id,
          title: session.title,
          messageCount: session.messages?.length || 0,
          lastMessagePreview: last?.content?.slice(0, 90) || '',
          lastMessageAt: session.lastMessageAt,
        };
        if (idx !== -1) {
          state.sessions.splice(idx, 1);
        }
        state.sessions.unshift(summary);
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload;
      });
  },
});

export const { clearCrisisAlert, clearChatError } = chatSlice.actions;
export default chatSlice.reducer;
