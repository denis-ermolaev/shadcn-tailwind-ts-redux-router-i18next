import { userListReducer } from "../features/User/FormUserSlice";
import { configureStore } from "@reduxjs/toolkit";
import { type UserListState } from "../features/User/FormUserSlice";
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import {
  authenticationReducer,
  type authenticationState,
} from "./authenticationSlice";
import { settingsReducer, type settingsState } from "./settingsSlice";

export interface state {
  userList: UserListState;
  auth: authenticationState;
  settings: settingsState;
}

export const store = configureStore({
  reducer: {
    userList: userListReducer,
    auth: authenticationReducer,
    settings: settingsReducer,
  },
});
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<state> = useSelector;

console.log(store.getState());
