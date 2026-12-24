import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getApiErrorMessage } from '../../api/axios';

export const fetchMoods = createAsyncThunk('mood/fetchMoods', async (days = 30, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/moods?days=${days}`);
    return data.moods;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const fetchMoodTrends = createAsyncThunk('mood/fetchTrends', async (days = 30, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/moods/trends?days=${days}`);
    return data;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const logMood = createAsyncThunk('mood/logMood', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/moods', payload);
    return data.mood;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err, 'Could not save mood check-in.'));
  }
});

export const removeMood = createAsyncThunk('mood/removeMood', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/moods/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

const moodSlice = createSlice({
  name: 'mood',
  initialState: {
    entries: [],
    trends: {
      days: 30,
      stats: { totalLogs: 0, averageScore: 0, streak: 0, topMood: null },
      distribution: {},
      timeline: [],
    },
    loading: false,
    saving: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMoods.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMoods.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchMoods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMoodTrends.fulfilled, (state, action) => {
        state.trends = action.payload;
      })
      .addCase(logMood.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(logMood.fulfilled, (state, action) => {
        state.saving = false;
        state.entries.unshift(action.payload);
      })
      .addCase(logMood.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })
      .addCase(removeMood.fulfilled, (state, action) => {
        state.entries = state.entries.filter((e) => e._id !== action.payload);
      });
  },
});

export default moodSlice.reducer;
