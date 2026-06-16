import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SettingsState } from '../../types';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const initialState: SettingsState = loadFromStorage<SettingsState>(
  'ai-client-settings',
  {
    serverUrl: 'http://localhost:3300',
  }
);

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setServerUrl(state, action: PayloadAction<string>) {
      state.serverUrl = action.payload;
      localStorage.setItem('ai-client-settings', JSON.stringify(state));
    },
  },
});

export const { setServerUrl } = settingsSlice.actions;
export default settingsSlice.reducer;
