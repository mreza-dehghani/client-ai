import { all, fork } from 'redux-saga/effects';
import { watchChat } from './chatSaga';
import { watchAuth } from './authSaga';

export default function* rootSaga() {
  yield all([fork(watchChat), fork(watchAuth)]);
}
