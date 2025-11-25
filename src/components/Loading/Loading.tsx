import { Loader2 } from "lucide-react";

export function Loading() {
  return (
    <div className="relative w-full min-h-screen">
      <div className="fixed inset-0 flex items-center justify-center z-40">
        {/* Спиннер:
          h-20 w-20: делаем его больше (20 * 0.25rem = 5rem = 80px)
          text-white: цвет спиннера, чтобы был виден на темном фоне
          animate-spin: анимация вращения
      */}
        <Loader2 className="h-20 w-20 text-gray-900 dark:text-gray-50 animate-spin" />
      </div>
    </div>
  );
}
