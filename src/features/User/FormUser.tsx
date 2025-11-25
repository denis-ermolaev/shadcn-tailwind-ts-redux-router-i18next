import { useFormik } from "formik";
import { z } from "zod";
import { createFormikValidator } from "@/utils/formikValidation"; // Ваша утилита для Zod и Formik

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { addUser, fetchUsers } from "./connectServer";
import axios from "axios";
import { FormUserTable } from "./FormUserTable";
import { type users } from "@/features/User/connectServer";
import { toast } from "sonner";

// Определяем схему с помощью Zod
export const userSchema = z.object({
  login: z.string().min(3, "Имя пользователя должно быть не менее 3 символов"),
  password: z.string().min(6, "Пароль должен быть не менее 6 символов"),
});
export type UserInput = z.infer<typeof userSchema>;

type formikStatus =
  | { type: "error" | "success"; message: string; users?: users }
  | undefined
  | null;

export function FormUser({ users }: { users: users }) {
  const formik = useFormik({
    initialValues: { login: "", password: "" },

    validate: createFormikValidator(userSchema), // Используем вашу утилиту

    onSubmit: async (values) => {
      formik.setStatus(null);
      try {
        const responseData = await addUser(values);
        console.log("Form submitted successfully:", responseData);
        if (responseData.status >= 200 && responseData.status < 300) {
          users = await fetchUsers();
          console.log("users из формика", users);
          formik.resetForm({
            status: {
              type: "success",
              message: "Пользователь успешно добавлен",
              users,
            },
          });
          toast.success("Пользователь успешно обновлён", {
            action: {
              label: "Закрыть",
              onClick: () => undefined,
            },
            position: "top-center",
            duration: 5000,
          });
        } else {
          formik.setStatus({
            type: "error",
            message: responseData.data,
          });
          toast.error("Неудалось обновить пользователя", {
            action: {
              label: "Закрыть",
              onClick: () => undefined,
            },
            position: "top-center",
            duration: 5000,
          });
        }
      } catch (err) {
        if (axios.isAxiosError(err)) {
          formik.setStatus({
            type: "error",
            message: err.message,
          });
          toast.error("Неудалось обновить пользователя", {
            action: {
              label: "Закрыть",
              onClick: () => undefined,
            },
            position: "top-center",
            duration: 5000,
          });
        }
      }
    },
  });

  const formStatus: formikStatus = formik.status;

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        <div>
          <label htmlFor="login">Логин:</label>
          <Input
            type="text"
            id="login"
            name="login"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.login}
          />
          {formik.touched.login && formik.errors.login ? (
            <div style={{ color: "red" }}>{formik.errors.login}</div>
          ) : null}
        </div>

        <div>
          <label htmlFor="password">Пароль:</label>
          <Input
            type="text"
            id="password"
            name="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
          {formik.touched.password && formik.errors.password ? (
            <div style={{ color: "red" }}>{formik.errors.password}</div>
          ) : null}
        </div>

        <Button type="submit" className="mt-2 mb-2">
          Добавить пользователя
        </Button>
      </form>
      <FormUserTable
        users={
          formStatus?.type === "success" ? formStatus?.users || users : users
        }
      />
    </>
  );
}
