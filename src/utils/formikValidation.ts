// utils/formikValidation.ts
import { z } from "zod";

/**
 * Универсальная функция валидации для Formik, использующая Zod-схему.
 * Преобразует Zod.errors в формат, понятный Formik.
 */
export const createFormikValidator =
  (schema: z.ZodSchema) => async (values: any) => {
    // 'any' здесь потому что Formik.values могут быть любыми
    try {
      await schema.parseAsync(values);
      return {}; // Если валидация успешна, возвращаем пустой объект ошибок
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        error.errors.forEach((err) => {
          const path = err.path.join(".");
          if (!errors[path]) {
            // Добавляем только первое сообщение для каждого поля
            errors[path] = err.message;
          }
        });
        return errors;
      }
      // Если это не ZodError, пробрасываем дальше
      throw error;
    }
  };
