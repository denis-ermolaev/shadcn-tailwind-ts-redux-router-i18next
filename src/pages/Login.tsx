import { useFormik } from "formik";
import { z } from "zod";
import { createFormikValidator } from "@/utils/formikValidation"; // Ваша утилита для Zod и Formik

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/general/store";
import { addUserDate, login } from "@/general/authenticationSlice";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast, Toaster } from "sonner";

// Определяем схему с помощью Zod
export const userSchema = z.object({
  login: z.string().min(3, "Имя пользователя должно быть не менее 3 символов"),
  password: z.string().min(3, "Пароль должен быть не менее 3 символов"),
});
export type UserInput = z.infer<typeof userSchema>;

type formikStatus =
  | { type: "error" | "success"; message: string }
  | undefined
  | null;

export default function Login() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const theme = useAppSelector((state) => state.settings.currentTheme);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { login: "", password: "" },

    validate: createFormikValidator(userSchema), // Используем вашу утилиту

    onSubmit: async (values) => {
      formik.setStatus(null);
      dispatch(addUserDate(values));
      await dispatch(login());
      formik.setStatus({ type: "error" });
    },
  });

  const formStatus: formikStatus = formik.status;
  if (isAuthenticated) {
    navigate("/");
  } else {
    if (formStatus?.type === "error") {
      toast.error("Неравильный логин или пароль", {
        id: "Login",
        action: {
          label: "Закрыть",
          onClick: () => undefined,
        },
        position: "top-center",
        duration: 5000,
      });
      formik.setStatus(null);
    }
  }
  return (
    <>
      <div className="flex justify-center items-center p-6 md:p-10 w-full min-h-screen">
        <div className="mr-auto ml-auto w-full max-w-sm">
          <Card>
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>
                Enter your login and password below to login to your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={formik.handleSubmit}>
                <div>
                  <label htmlFor="login">Логин:</label>
                  <Input
                    type="text"
                    id="login"
                    name="login" // Важно: name должен соответствовать ключу в initialValues/schema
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
                    type="password" // Для пароля лучше использовать type="password"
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

                <Button
                  type="submit"
                  variant="default"
                  className="mt-2 mb-2 w-full"
                >
                  Войти
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Toaster theme={theme} />
    </>
  );
}
