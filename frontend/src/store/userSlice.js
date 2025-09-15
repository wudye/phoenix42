// src/store/userSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api'; // Adjust import path as needed

const EMPTY_SESSION = {
  username: null,
  scope: '',
  expires: 0,
  access_token: '',
  refresh_token: '',
  authorities: [],
  token_type: 'bearer',
  jti: '',
  rememberMe: false,
  language: ''
};

const EMPTY_ACCOUNT = {
  id: null,
  username: null,
  name: '',
  avatar: '',
  telephone: '',
  email: '',
  location: ''
};

const initialState = {
  session: api.option.hasSession()
    ? { ...EMPTY_SESSION, ...api.option.getSession() }
    : { ...EMPTY_SESSION },
  account: { ...EMPTY_ACCOUNT },
  favorite: []
};

// Async thunk for refreshing session
export const refreshSession = createAsyncThunk(
  'user/refreshSession',
  async (_, { getState, dispatch, rejectWithValue }) => {
    const { session } = getState().user;
    try {
      const { data } = await api.auth.refresh(session.refresh_token);
      return data;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setupSession(state, action) {
      const session = action.payload;
      session.expires = new Date().getTime() + (session.expires_in * 1000);
      Object.assign(state.session, session);
      api.option.setSession(session);
    },
    clearSession(state) {
      state.session = { ...EMPTY_SESSION };
      state.account = { ...EMPTY_ACCOUNT };
      api.option.removeSession();
    },
    updateAccount(state, action) {
      Object.assign(state.account, action.payload);
    },
    addFavorite(state, action) {
      state.favorite = [...state.favorite, action.payload];
    },
    removeFavorite(state, action) {
      state.favorite = state.favorite.filter(x => x !== action.payload);
    }
  },
  extraReducers: builder => {
    builder
      .addCase(refreshSession.fulfilled, (state, action) => {
        // On successful refresh, update session
        userSlice.caseReducers.setupSession(state, { payload: action.payload });
      })
      .addCase(refreshSession.rejected, (state) => {
        // On failure, clear session
        userSlice.caseReducers.clearSession(state);
      });
  }
});

export const {
  setupSession,
  clearSession,
  updateAccount,
  addFavorite,
  removeFavorite
} = userSlice.actions;

export default userSlice.reducer;