import { useFormik } from "formik";
import { z } from "zod";
import { createFormikValidator } from "@/utils/formikValidation"; // Ваша утилита для Zod и Formik

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { putUser, type users } from "@/features/User/connectServer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDownIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { getDateString, getTimeString } from "@/utils/workingDatetime";

// Определяем схему с помощью Zod
export const userSchema = z.object({
  login: z.string().min(3, "Имя пользователя должно быть не менее 3 символов"),
  password: z.string().min(6, "Пароль должен быть не менее 6 символов"),
  firstName: z
    .string()
    .min(2, "Имя должно быть больше 2-х символов")
    .regex(
      /^[А-ЯA-Z][а-яА-Яa-zA-Z\s\-]*$/, // Регулярное выражение для имени
      "Имя должно начинаться с заглавной буквы и не должно содержать цифр или специальных символов."
    )
    .optional(),
  lastName: z
    .string()
    .min(2, "Фамилия должна быть больше 2-х символов")
    .regex(
      /^[А-ЯA-Z][а-яА-Яa-zA-Z\s\-]*$/, // Регулярное выражение для имени
      "Имя должно начинаться с заглавной буквы и не должно содержать цифр или специальных символов."
    )
    .optional(),
  email: z.string().email("Нужно ввести е-майл").optional(),
  role: z.enum(["администратор", "редактор", "пользователь"], {
    message: `Допускается значение "администратор", "редактор", "пользователь"`,
  }),
  status: z.enum(["активен", "диактивирован", "забанен"], {
    message: `Допускается значение "активен", "диактивирован", "забанен"`,
  }),
  lastLogin: z
    .object({
      Date: z.date(), // Здесь "timestamp" - это имя поля внутри объекта lastLogin
      // Можно добавить другие связанные данные, например:
      Time: z
        .string()
        .regex(
          /^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/,
          "Неверный формат времени. Ожидается HH:MM:SS"
        ),
    })
    .optional(), // Если entire lastLogin object is optional
});
export type UserInput = z.infer<typeof userSchema>;

const russianNameForField = {
  login: "Логин:",
  password: "Пароль:",
  firstName: "Имя:",
  lastName: "Фамилия:",
  email: "Емайл:",
  status: "Статус:",
};

export function FormUserDetail({ userData }: { userData: users[0] }) {
  const { userId } = useParams();

  const [open, setOpen] = useState(false);
  const formik = useFormik({
    initialValues: {
      login: userData.login,
      password: userData.password,
      firstName: userData.firstName ?? "",
      lastName: userData.lastName ?? "",
      email: userData.email ?? "",
      role: userData.role ?? "",
      status: userData.status ?? "",
      lastLogin: {
        Date: new Date(getDateString(new Date(userData.lastLogin ?? ""))),
        Time: getTimeString(new Date(userData.lastLogin ?? "")) ?? "10:00:00",
      },
    },

    validate: createFormikValidator(userSchema),

    onSubmit: async (values) => {
      const dateString = getDateString(values.lastLogin.Date);
      console.log(values);
      formik.setStatus(null);
      const data = {
        ...values,
        lastLogin: new Date(
          `${dateString}T${values.lastLogin.Time}`
        ).toISOString(),
        id: userId,
      };
      const responce = await putUser(data);
      if (responce.status >= 200 && responce.status < 300) {
        toast.success("Пользователь успешно обновлён", {
          action: {
            label: "Закрыть",
            onClick: () => undefined,
          },
          position: "top-center",
          duration: 5000,
        });
      } else {
        toast.error("Неудалось обновить пользователя", {
          action: {
            label: "Закрыть",
            onClick: () => undefined,
          },
          position: "top-center",
          duration: 5000,
        });
      }
    },
  });

  const textFields: Array<
    keyof Pick<
      UserInput,
      "login" | "password" | "firstName" | "lastName" | "email" | "status"
    >
  > = ["login", "password", "firstName", "lastName", "email", "status"];

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        {textFields.map((value) => {
          return (
            <div key={value} className="flex flex-col gap-1 mt-2">
              <Label htmlFor={value}>{russianNameForField[value]}</Label>
              <Input
                type={value !== "email" ? "text" : "email"}
                id={value}
                name={value}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values[value]}
              />
              {formik.touched[value] && formik.errors[value] ? (
                <div style={{ color: "red" }}>{formik.errors[value]}</div>
              ) : null}
            </div>
          );
        })}

        <div className="flex flex-col gap-1">
          <Label>Роль:</Label>
          <Select
            name="role"
            onValueChange={(selectedValue) => {
              // Устанавливаем значение поля 'role' в Formik
              formik.setFieldValue("role", selectedValue);
              // Отмечаем поле как "тронутое" (touched)
              formik.setFieldTouched("role", true);
              // Formik также предоставляет setFieldTouched, который нужен для активации валидации при потере фокуса.
              // Но в случае Select, обычно onValueChange является достаточным триггером.
            }}
            value={formik.values.role}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Роль" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="пользователь">пользователь</SelectItem>
              <SelectItem value="администратор">администратор</SelectItem>
              <SelectItem value="редактор">редактор</SelectItem>
            </SelectContent>
          </Select>
          {formik.touched.role && formik.errors.role ? (
            <div style={{ color: "red" }}>{formik.errors.role}</div>
          ) : null}
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <Label className="px-1">Последний вход:</Label>
          <div className="flex gap-4 mt-2">
            <div className="w-full flex flex-col gap-3">
              <Label htmlFor="date-picker" className="px-1">
                Дата:
              </Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    id="date-picker"
                    className="w-full justify-between font-normal"
                  >
                    {formik.values.lastLogin.Date
                      ? formik.values.lastLogin.Date.toLocaleDateString()
                      : "Select date"}
                    <ChevronDownIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto overflow-hidden p-0"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={formik.values.lastLogin.Date}
                    captionLayout="dropdown"
                    onSelect={(date) => {
                      // Устанавливаем значение поля 'role' в Formik
                      formik.setFieldValue("lastLogin.Date", date);
                      // Отмечаем поле как "тронутое" (touched)
                      formik.setFieldTouched("lastLogin.Date", true);
                      setOpen(false);
                      // Formik также предоставляет setFieldTouched, который нужен для активации валидации при потере фокуса.
                      // Но в случае Select, обычно onValueChange является достаточным триггером.
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="w-full flex flex-col gap-3">
              <Label htmlFor="lastLogin.Time" className="px-1">
                Время:
              </Label>
              <Input
                type="time"
                id="lastLogin.Time"
                name="lastLogin.Time"
                step="1"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.lastLogin.Time}
                className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
              {formik.touched.lastLogin?.Time &&
              formik.errors.lastLogin?.Time ? (
                <div style={{ color: "red" }}>
                  {formik.errors.lastLogin?.Time}
                </div>
              ) : null}
            </div>
          </div>
        </div>
        <div className="w-full flex justify-center">
          <Button type="submit" className="mt-2 mb-2">
            Обновить данные пользователя
          </Button>
        </div>
      </form>
    </>
  );
}
