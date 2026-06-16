import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState } from '../../types';

function loadToken(): string | null {
  try {
    return localStorage.getItem('ai-client-token');
  } catch {
    return null;
  }
}

function loadUsername(): string | null {
  try {
    return localStorage.getItem('ai-client-username');
  } catch {
    return null;
  }
}

const initialState: AuthState = {
  token: loadToken(),
  username: loadUsername(),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state, action: PayloadAction<{ username: string; password: string }>) {
      state.loading = true;
      state.error = null;
      void action;
    },
    loginSuccess(state, action: PayloadAction<{ token: string; username: string }>) {
      state.token = action.payload.token;
      state.username = action.payload.username;
      state.loading = false;
      state.error = null;
      localStorage.setItem('ai-client-token', action.payload.token);
      localStorage.setItem('ai-client-username', action.payload.username);
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    registerStart(state, action: PayloadAction<{ username: string; password: string }>) {
      state.loading = true;
      state.error = null;
      void action;
    },
    registerSuccess(state, action: PayloadAction<{ token: string; username: string }>) {
      state.token = action.payload.token;
      state.username = action.payload.username;
      state.loading = false;
      state.error = null;
      localStorage.setItem('ai-client-token', action.payload.token);
      localStorage.setItem('ai-client-username', action.payload.username);
    },
    registerFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.token = null;
      state.username = null;
      state.error = null;
      localStorage.removeItem('ai-client-token');
      localStorage.removeItem('ai-client-username');
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  registerStart,
  registerSuccess,
  registerFailure,
  logout,
  clearAuthError,
} = authSlice.actions;
export default authSlice.reducer;
