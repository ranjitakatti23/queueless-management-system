import { createSlice, nanoid } from '@reduxjs/toolkit';
import { KEYS, loadState } from '../utils/localStorage';
import { buildSampleTokens } from '../utils/queueHelpers';

// Token status flow: waiting -> serving -> completed   (or -> cancelled)
const initialState = {
  tokens: loadState(KEYS.tokens, null) || buildSampleTokens(),
};

const queueSlice = createSlice({
  name: 'queue',
  initialState,
  reducers: {
    bookToken: {
      reducer(state, action) {
        // Next token number = highest number in THIS organisation + counter queue + 1 (starts at 101)
        const highest = state.tokens
          .filter((t) => t.orgId === action.payload.orgId && t.counter === action.payload.counter)
          .reduce((max, t) => Math.max(max, t.tokenNumber), 100);
        state.tokens.push({ ...action.payload, tokenNumber: highest + 1, status: 'waiting' });
      },
      prepare(data) {
        return { payload: { ...data, id: `TKN-${nanoid(6).toUpperCase()}`, createdAt: new Date().toISOString() } };
      },
    },
    cancelToken(state, action) {
      const token = state.tokens.find((t) => t.id === action.payload);
      if (token && (token.status === 'waiting' || token.status === 'serving')) {
        token.status = 'cancelled';
      }
    },
    // Admin: finish the current token of one queue (organisation + counter) and serve the next waiting one
    callNext(state, action) {
      const { orgId, counter } = action.payload;
      const inQueue = (t) => t.orgId === orgId && t.counter === counter;
      const next = state.tokens
        .filter((t) => inQueue(t) && t.status === 'waiting')
        .sort((a, b) => a.tokenNumber - b.tokenNumber)[0];
      if (!next) return;
      const serving = state.tokens.find((t) => inQueue(t) && t.status === 'serving');
      if (serving) serving.status = 'completed';
      next.status = 'serving';
    },
    completeToken(state, action) {
      const token = state.tokens.find((t) => t.id === action.payload);
      if (token && token.status === 'serving') token.status = 'completed';
    },
    setTokens(state, action) {
      state.tokens = action.payload;
    },
  },
});

export const { bookToken, cancelToken, callNext, completeToken, setTokens } = queueSlice.actions;
export default queueSlice.reducer;
