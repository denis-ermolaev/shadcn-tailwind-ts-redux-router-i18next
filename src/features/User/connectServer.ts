import axios from "axios";
import { type UserInput } from "./FormUser";
import type { LoaderFunctionArgs } from "react-router-dom";
export type users = {
  id?: string;
  login: string;
  password: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
  status?: string;
  lastLogin?: string;
}[];

export async function fetchUsers() {
  const responce = await axios.get("http://localhost:3000/users");
  return responce.data;
}
export async function fetchUserById({ params }: LoaderFunctionArgs) {
  const userId = params.userId as string;
  const responce = await axios.get(`http://localhost:3000/users/${userId}`);
  return responce.data;
}

export async function addUser(data: UserInput) {
  try {
    const response = await axios.post("http://localhost:3000/users", data); // Отправляем уже типизированные данные
    console.log("addUser", response.data);
    return response; // Возвращаем весь объект ответа axios
  } catch (error) {
    // Обработка ошибок axios (сетевых, или ошибок от сервера API)
    console.error("Ошибка в addUser:", error);
    throw error; // Перебрасываем ошибку дальше
  }
}
export async function putUser(data: users[0]) {
  try {
    const response = await axios.put(
      `http://localhost:3000/users/${data.id}`,
      data
    ); // Отправляем уже типизированные данные
    console.log("putUser", response.data);
    return response; // Возвращаем весь объект ответа axios
  } catch (error) {
    // Обработка ошибок axios (сетевых, или ошибок от сервера API)
    console.error("Ошибка в putUser:", error);
    throw error; // Перебрасываем ошибку дальше
  }
}
