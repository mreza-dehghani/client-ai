import { call, put, select, takeLatest } from 'redux-saga/effects';
import { sendMessage, receiveMessage, receiveError } from '../slices/chatSlice';
import { sendToAgent } from '../../services/agentApi';
import type { AuthState, SettingsState, Message } from '../../types';

interface RootState {
  settings: SettingsState;
  auth: AuthState;
  chat: { messages: Message[] };
}

function* handleSendMessage(action: ReturnType<typeof sendMessage>) {
  const state: RootState = yield select((s: RootState) => s);
  const { serverUrl } = state.settings;
  const { token } = state.auth;

  const history = token
    ? state.chat.messages
        .filter((m: Message) => !m.loading && !m.error)
        .slice(0, -1)
        .map((m: Message) => ({ role: m.role, content: m.content }))
    : [];

  try {
    const response: { response: string } = yield call(
      sendToAgent,
      serverUrl,
      token ?? '',
      { message: action.payload, history }
    );
    yield put(receiveMessage({ content: response.response }));
  } catch (error) {
    yield put(
      receiveError(error instanceof Error ? error.message : 'Unknown error')
    );
  }
}

export function* watchChat() {
  yield takeLatest(sendMessage.type, handleSendMessage);
}
