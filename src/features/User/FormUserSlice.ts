import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
// 1. Определяем тип для элемента в списке пользователей
interface User {
  id?: string;
  login: string;
  password: string;
  // Добавьте другие поля пользователя, если они есть
}

// 2. Определяем тип для всего состояния slice
export interface UserListState {
  users: User[]; // Указываем, что users - это массив объектов типа User
  loading: boolean;
  error: string | null; // error может быть строкой или null
}

const initialState: UserListState = {
  users: [],
  loading: false,
  error: null,
};

export const fetchUser = createAsyncThunk("userList/fetchUser", async () => {
  const responce = await fetch("http://localhost:3000/users");
  return await responce.json();
});
export const addUserFetch = createAsyncThunk(
  "userList/addUserFetch",
  async (args: { login: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await fetch("http://localhost:3000/users", {
        method: "POST", // Указываем метод запроса
        headers: {
          "Content-Type": "application/json", // Обязательно указываем тип контента как JSON
        },
        body: JSON.stringify({
          // Преобразуем объект в JSON-строку
          login: args.login,
          password: args.password,
        }),
      });
      if (!response.ok) {
        rejectWithValue(`Ошибка при загрузки. Статус: ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      rejectWithValue(err || "Неизвестная ошибка");
    }
  }
);

const userListSlice = createSlice({
  name: "userList",
  initialState,
  reducers: {
    addUser(state, action: PayloadAction<User>) {
      state.users.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      })
      .addCase(addUserFetch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addUserFetch.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          // Добавьте проверку, если action.payload может быть undefined
          state.users.push(action.payload);
        }
      })
      .addCase(addUserFetch.rejected, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.error = action.payload as string;
        } else {
          state.error = action.error.message ?? null;
        }
      });
  },
});

export const userListReducer = userListSlice.reducer;
export const { addUser } = userListSlice.actions;
