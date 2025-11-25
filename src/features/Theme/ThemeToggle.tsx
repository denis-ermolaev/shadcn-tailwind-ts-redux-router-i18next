import { Button } from "@/components/ui/button"; // Shadcn UI Button
import { useAppDispatch, useAppSelector, type state } from "@/general/store";
import { changeTheme } from "@/general/settingsSlice";
import { MoonIcon, SunIcon } from "lucide-react";
export function ThemeToggle({
  variant,
}: {
  variant: "ghost" | "default" | "outline";
}) {
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector(
    (state: state) => state.settings.currentTheme
  );

  const handleToggle = () => {
    dispatch(changeTheme());
  };
  console.log("currentTheme", currentTheme);

  return (
    <Button
      variant={variant}
      size="icon"
      className="mr-4"
      onClick={handleToggle}
    >
      {currentTheme === "light" ? (
        <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      ) : (
        <MoonIcon className="h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
