import { call, put, select, takeLatest } from 'redux-saga/effects';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  registerStart,
  registerSuccess,
  registerFailure,
} from '../slices/authSlice';
import { login, register } from '../../services/authApi';
import type { SettingsState } from '../../types';

interface RootState {
  settings: SettingsState;
}

interface AuthAction {
  type: string;
  payload: { username: string; password: string };
}

function* handleLogin(action: AuthAction) {
  const state: RootState = yield select((s: RootState) => s);
  const { username, password } = action.payload;
  try {
    const response: { token: string; username: string } = yield call(
      login,
      state.settings.serverUrl,
      username,
      password
    );
    yield put(loginSuccess(response));
  } catch (error) {
    yield put(loginFailure(error instanceof Error ? error.message : 'Unknown error'));
  }
}

function* handleRegister(action: AuthAction) {
  const state: RootState = yield select((s: RootState) => s);
  const { username, password } = action.payload;
  try {
    const response: { token: string; username: string } = yield call(
      register,
      state.settings.serverUrl,
      username,
      password
    );
    yield put(registerSuccess(response));
  } catch (error) {
    yield put(registerFailure(error instanceof Error ? error.message : 'Unknown error'));
  }
}

export function* watchAuth() {
  yield takeLatest(loginStart.type, handleLogin);
  yield takeLatest(registerStart.type, handleRegister);
}
