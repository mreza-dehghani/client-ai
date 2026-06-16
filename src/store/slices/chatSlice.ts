import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ChatState } from '../../types';

const initialState: ChatState = {
  messages: [],
  loading: false,
  error: null,
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    sendMessage(state, action: PayloadAction<string>) {
      state.messages.push({
        id: generateId(),
        role: 'user',
        content: action.payload,
        timestamp: Date.now(),
      });
      state.messages.push({
        id: generateId(),
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
        loading: true,
      });
      state.loading = true;
      state.error = null;
    },
    receiveMessage(state, action: PayloadAction<{ content: string }>) {
      const lastMsg = state.messages[state.messages.length - 1];
      if (lastMsg && lastMsg.role === 'assistant') {
        lastMsg.content = action.payload.content;
        lastMsg.loading = false;
      }
      state.loading = false;
    },
    receiveError(state, action: PayloadAction<string>) {
      const lastMsg = state.messages[state.messages.length - 1];
      if (lastMsg && lastMsg.role === 'assistant') {
        lastMsg.error = action.payload;
        lastMsg.loading = false;
      }
      state.loading = false;
      state.error = action.payload;
    },
    clearMessages(state) {
      state.messages = [];
      state.error = null;
      state.loading = false;
    },
  },
});

export const { sendMessage, receiveMessage, receiveError, clearMessages } =
  chatSlice.actions;
export default chatSlice.reducer;
