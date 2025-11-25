import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { state } from "./store";

export interface authenticationState {
  isAuthenticated: boolean;
  user: {
    login: string | null;
    password: string | null;
  };
  authStatus: "idle" | "loading" | "succeeded" | "failed";
  error: null | string;
}

const initialState: authenticationState = {
  isAuthenticated: false,
  user: {
    login: localStorage.getItem("login"),
    password: localStorage.getItem("password"),
  },
  authStatus: "idle",
  error: null,
};

export const login = createAsyncThunk(
  "authentication/login",
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as state;
    console.log("login", state);
    if (
      state.auth.user.login === "admin" &&
      state.auth.user.password === "admin"
    ) {
      return true;
    } else {
      //   return false;
      return rejectWithValue("Неправильный логин или пароль");
    }
  }
);

const authenticationSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    addUserDate(
      state,
      action: { payload: { login: string; password: string } }
    ) {
      state.user = action.payload;
      state.authStatus = "idle";
    },
    logOut(state) {
      state.user = {
        login: null,
        password: null,
      };
      state.authStatus = "idle";
      state.isAuthenticated = false;
      localStorage.removeItem("login");
      localStorage.removeItem("password");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.authStatus = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.authStatus = "succeeded";
        console.log("login.fulfilled", action.payload);
        state.isAuthenticated = action.payload;
        if (state.user.login && state.user.password) {
          localStorage.setItem("login", state.user.login);
          localStorage.setItem("password", state.user.password);
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.authStatus = "failed";
        console.log("Запуск login.rejected");
        state.error = action.error.message ?? null;
      });
  },
});

export const authenticationReducer = authenticationSlice.reducer;
export const { addUserDate, logOut } = authenticationSlice.actions;
