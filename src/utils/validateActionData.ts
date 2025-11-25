// src/utils/validateActionData.ts
import { z } from "zod";

/**
 * Функция для валидации сырых данных (например, из formData) с помощью Zod-схемы.
 * Возвращает объект с валидированными данными (если успешно) или объект с ошибками.
 *
 * @param schema Ваша Zod-схема, по которой нужно валидировать данные.
 * @param rawData Сырые данные, которые нужно валидировать (например, Object.fromEntries(formData)).
 * @returns Promise<{ success: true; data: z.infer<typeof schema> } | { success: false; errors: Record<string, string> }>
 */
export async function validateActionData<T extends z.ZodSchema>(
  schema: T,
  rawData: Record<string, unknown> // Record<string, unknown> чтобы быть гибким к rawData
): Promise<
  | { success: true; data: z.infer<T> }
  | { success: false; errors: Record<string, string> }
> {
  try {
    // Используем parseAsync для асинхронной валидации, если в схеме есть async-валидаторы.
    // Если вы уверены, что все валидаторы синхронные, можно использовать schema.parse(rawData).
    const data = await schema.parseAsync(rawData);
    return { success: true, data: data as z.infer<T> }; // Утверждаем тип для компилятора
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
      return { success: false, errors };
    }
    // Если это не ZodError, возвращаем общую ошибку
    console.error("Непредвиденная ошибка при валидации данных:", error);
    return {
      success: false,
      errors: { _general: "Произошла непредвиденная ошибка валидации." },
    };
  }
}
