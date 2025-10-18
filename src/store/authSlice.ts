import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  username: string;
  isLoggedIn: boolean;
  error: string;
}

const initialState: AuthState = {
  username: "",
  isLoggedIn: false,
  error: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUsername: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    loginSuccess: (state) => {
      state.isLoggedIn = true;
      state.error = "";
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.username = "";
      state.error = "";
    },
  },
});

export const { setUsername, setError, loginSuccess, logout } =
  authSlice.actions;
export default authSlice.reducer;
