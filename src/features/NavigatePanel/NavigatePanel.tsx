import { NavLink } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuList,
} from "@radix-ui/react-navigation-menu"; // Проверьте правильность импорта Shadcn NavigationMenu
import { cn } from "@/lib/utils"; // Утилита для объединения классов
import { Button } from "../../components/ui/button";
import { useAppDispatch } from "@/general/store";
import { logOut } from "@/general/authenticationSlice";
import { ThemeToggle } from "@/features/Theme/ThemeToggle";
import { LogOutIcon } from "lucide-react";
import { LanguageToggle } from "../translation/LanguageToggle";

export function NavigatePanel({ fixed = true }: { fixed?: boolean }) {
  const dispatch = useAppDispatch();
  return (
    // Общая обертка для панели, чтобы она была фиксированной и занимала всю ширину
    <header
      className={cn(
        `${fixed ? "fixed top-0 left-0 right-0 z-50" : "invisible"}`, // Фиксированное позиционирование, сверху, слева, справа, поверх других элементов
        "bg-background", // Фон из темы Shadcn
        "shadow-sm", // Легкая тень снизу
        "border-b", // Тонкая нижняя граница
        "py-3 px-6", // Внутренние отступы по вертикали и горизонтали
        "mb-4",
        "flex justify-center items-center", // Выравнивание внутри
        "w-full"
      )}
    >
      <NavigationMenu className="flex flex-wrap justify-between items-center gap-x-4 mx-auto w-full">
        {/*
          Убираем NavigationMenuLink вокруг NavLink, так как NavLink сам по себе является
          ссылкой и не нуждается в дополнительной обёртке NavigationMenuLink,
          которая скорее используется для внутренних ссылок меню Radix.
          Вместо этого мы стилизуем NavLink как триггер меню или кнопку.
        */}
        <div className="flex items-center">
          {/* Может быть логотип или название вашего сайта */}
          <NavLink
            to="/"
            className="hidden md:block mr-8 font-bold text-primary text-lg"
          >
            Admin dashboard
          </NavLink>
          {/* Список основных навигационных ссылок */}
          <NavigationMenuList className="flex flex-wrap gap-2">
            {" "}
            {/* space-x-2 для горизонтальных отступов */}
            <NavLink
              to={"/"}
              // Используем navigationMenuTriggerStyle для стилизации, как в Shadcn NavigationMenu
              // или buttonVariants для кнопочного стиля.
              // Здесь navigationMenuTriggerStyle часто лучше подходит для навигации.
              className={({ isActive }) =>
                cn(
                  "px-4 py-2", // Добавим немного больше padding, если нужно
                  "hover:bg-accent hover:text-accent-foreground", // Эффекты при наведении
                  isActive && "bg-accent text-accent-foreground font-semibold" // Стиль для активной ссылки
                )
              }
            >
              Home
            </NavLink>
            <NavLink
              to={"/form"}
              className={({ isActive }) =>
                cn(
                  "px-4 py-2",
                  "hover:bg-accent hover:text-accent-foreground",
                  isActive && "bg-accent text-accent-foreground font-semibold"
                )
              }
            >
              Form
            </NavLink>
            <NavLink
              to={"/view"}
              className={({ isActive }) =>
                cn(
                  "px-4 py-2",
                  "hover:bg-accent hover:text-accent-foreground",
                  isActive && "bg-accent text-accent-foreground font-semibold"
                )
              }
            >
              View
            </NavLink>
          </NavigationMenuList>
        </div>
        <div className="flex justify-center items-stretch p-1 w-full vsm:w-auto">
          <LanguageToggle />
          <ThemeToggle variant="ghost" />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              console.log("Кнопка выхода нажата");
              dispatch(logOut());
            }}
          >
            <LogOutIcon className="w-[1.2rem] h-[1.2rem]" />
          </Button>
        </div>
      </NavigationMenu>
    </header>
  );
}
