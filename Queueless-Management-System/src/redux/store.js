import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import queueReducer from './queueSlice';
import { KEYS, saveState } from '../utils/localStorage';

const store = configureStore({
  reducer: { auth: authReducer, queue: queueReducer },
});

// Every time the store changes, save what we need to LocalStorage.
store.subscribe(() => {
  const { auth, queue } = store.getState();
  saveState(KEYS.auth, { users: auth.users, currentUser: auth.currentUser });
  saveState(KEYS.tokens, queue.tokens);
});

export default store;
