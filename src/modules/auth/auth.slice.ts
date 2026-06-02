import { StatusMessage } from '@/types/response.types';
import { authenticateUser, loginUser, registerUser, resendEmail } from './auth.service';
import { AuthState } from './auth.types';
import { createSlice } from '@reduxjs/toolkit';

const initialState: AuthState = {
  user: null,
  isInitialized: false,
  isLoading: false,
  isError: false,
  message: '',
  emailToBeVerified: '',
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
        state.emailToBeVerified = '';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;
        if (
          action.payload.status === StatusMessage.SUCCESS &&
          typeof action.payload.data !== 'string'
        )
          state.user = action.payload.data;
        else if (
          action.payload.status === StatusMessage.PENDING_VERIFICATION &&
          typeof action.payload.data === 'string'
        ) {
          state.emailToBeVerified = action.payload.data;
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isInitialized = true;
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
        state.emailToBeVerified = '';
      })
      .addCase(authenticateUser.pending, (state) => {
        state.isInitialized = false;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(authenticateUser.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;
        state.user = action.payload.data;
      })
      .addCase(authenticateUser.rejected, (state) => {
        state.isInitialized = true;
        state.isLoading = false;
      })
      .addCase(registerUser.pending, (state) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;
        state.emailToBeVerified = action.payload.data;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.emailToBeVerified = '';
        state.isInitialized = true;
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
      })
      .addCase(resendEmail.pending, (state) => {
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(resendEmail.fulfilled, (state) => {
        state.isError = false;
        state.isLoading = false;
        state.message = 'Email Sent Successfully';
      })
      .addCase(resendEmail.rejected, (state, action) => {
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
      });
  },
});
export const authReducer = authSlice.reducer;
