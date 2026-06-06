import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { summarizeThread, rephraseText } from '../services/aiService';
import { handleApiError } from '../utils/handleApiError';

const initialState = {
  summary: null,
  rephrased: null,
  loading: false,
  error: null,
};

export const summarizeThreadThunk = createAsyncThunk(
  'ai/summarize',
  async ({ title, content }, thunkAPI) => {
    try {
      return await summarizeThread(title, content);
    } catch (err) {
      return thunkAPI.rejectWithValue(handleApiError(err));
    }
  }
);

export const rephraseTextThunk = createAsyncThunk(
  'ai/rephrase',
  async (text, thunkAPI) => {
    try {
      return await rephraseText(text);
    } catch (err) {
      return thunkAPI.rejectWithValue(handleApiError(err));
    }
  }
);

const aiSlice = createSlice({
  name: 'ai',
  initialState,
  reducers: {
    clearSummary: (state) => {
      state.summary = null;
      state.error = null;
    },
    clearRephrased: (state) => {
      state.rephrased = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(summarizeThreadThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(summarizeThreadThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })
      .addCase(summarizeThreadThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(rephraseTextThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(rephraseTextThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.rephrased = action.payload;
      })
      .addCase(rephraseTextThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSummary, clearRephrased } = aiSlice.actions;
export default aiSlice.reducer;
