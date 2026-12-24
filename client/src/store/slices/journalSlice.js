import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getApiErrorMessage } from '../../api/axios';

export const fetchJournals = createAsyncThunk('journal/fetchAll', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams();
    if (params.search) query.set('search', params.search);
    if (params.moodTag && params.moodTag !== 'all') query.set('moodTag', params.moodTag);
    const { data } = await api.get(`/journals?${query.toString()}`);
    return data.journals;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

export const createJournal = createAsyncThunk('journal/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/journals', payload);
    return data.journal;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err, 'Failed to save journal entry.'));
  }
});

export const updateJournal = createAsyncThunk('journal/update', async ({ id, payload }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/journals/${id}`, payload);
    return data.journal;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err, 'Failed to update journal entry.'));
  }
});

export const deleteJournal = createAsyncThunk('journal/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/journals/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(getApiErrorMessage(err));
  }
});

const journalSlice = createSlice({
  name: 'journal',
  initialState: {
    entries: [],
    loading: false,
    saving: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJournals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJournals.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchJournals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createJournal.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(createJournal.fulfilled, (state, action) => {
        state.saving = false;
        state.entries.unshift(action.payload);
      })
      .addCase(createJournal.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })
      .addCase(updateJournal.fulfilled, (state, action) => {
        const idx = state.entries.findIndex((j) => j._id === action.payload._id);
        if (idx !== -1) state.entries[idx] = action.payload;
        state.entries.sort((a, b) => Number(b.isPinned) - Number(a.isPinned));
      })
      .addCase(deleteJournal.fulfilled, (state, action) => {
        state.entries = state.entries.filter((j) => j._id !== action.payload);
      });
  },
});

export default journalSlice.reducer;
