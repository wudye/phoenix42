// src/store/notificationSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  exception: null,
  notification: null
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setException(state, action) {
      state.exception = action.payload;
    },
    clearException(state) {
      state.exception = null;
    },
    setNotification(state, action) {
      state.notification = action.payload;
    },
    clearNotification(state) {
      state.notification = null;
    }
  }
});

export const {
  setException,
  clearException,
  setNotification,
  clearNotification
} = notificationSlice.actions;

export default notificationSlice.reducer;