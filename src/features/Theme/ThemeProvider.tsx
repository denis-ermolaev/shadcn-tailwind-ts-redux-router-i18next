import { useAppSelector, type state } from "@/general/store";
import { useEffect } from "react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const currentTheme = useAppSelector(
    (state: state) => state.settings.currentTheme
  );

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark"); // Удаляем существующие классы, если есть
    root.classList.add(currentTheme);
  }, [currentTheme]);
  return <>{children}</>;
}
