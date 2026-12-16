import { createSlice, nanoid } from '@reduxjs/toolkit';
import { KEYS, loadState } from '../utils/localStorage';

// Demo accounts. NOTE: passwords are stored as plain text in LocalStorage.
// This is only a frontend demonstration, NOT production-grade security.
const seedUsers = [
  { id: 'admin-1', name: 'Admin', email: 'admin@queueless.com', phone: '9000000001', password: 'admin123', role: 'admin' },
  { id: 'u-demo', name: 'Demo User', email: 'user@queueless.com', phone: '9000000002', password: 'user123', role: 'user' },
];

const saved = loadState(KEYS.auth, null);

const initialState = {
  users: saved?.users || seedUsers,
  currentUser: saved?.currentUser || null,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register: {
      reducer(state, action) {
        const newUser = action.payload;
        if (state.users.some((u) => u.email === newUser.email)) {
          state.error = 'An account with this email already exists.';
          return;
        }
        state.users.push(newUser);
        state.currentUser = newUser;
        state.error = null;
      },
      // "prepare" lets us add the id here, keeping the reducer pure
      prepare(data) {
        return { payload: { ...data, id: nanoid(), role: 'user' } };
      },
    },
    login(state, action) {
      const { email, password } = action.payload;
      const user = state.users.find((u) => u.email === email && u.password === password);
      if (!user) {
        state.error = 'Invalid email or password.';
        return;
      }
      state.currentUser = user;
      state.error = null;
    },
    logout(state) {
      state.currentUser = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const { register, login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
