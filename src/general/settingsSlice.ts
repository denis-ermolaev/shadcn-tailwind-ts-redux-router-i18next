import { createSlice } from "@reduxjs/toolkit";
import i18n from "i18next";

export interface settingsState {
  currentTheme: "light" | "dark";
  language: "ru" | "en";
}

const initialState: settingsState = {
  currentTheme: (localStorage.getItem("theme") as "light" | "dark") || "light",
  language: (localStorage.getItem("language") ?? "ru") as "ru" | "en",
};

const settingsSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    changeTheme(state) {
      state.currentTheme = state.currentTheme === "light" ? "dark" : "light";
      localStorage.setItem("theme", state.currentTheme);
    },
    changeLanguage(state, action: { payload: { language: "ru" | "en" } }) {
      console.log(action);
      state.language = action.payload.language;
      i18n.changeLanguage(state.language);
      localStorage.setItem("language", state.language);
    },
  },
});

export const settingsReducer = settingsSlice.reducer;
export const { changeTheme, changeLanguage } = settingsSlice.actions;
