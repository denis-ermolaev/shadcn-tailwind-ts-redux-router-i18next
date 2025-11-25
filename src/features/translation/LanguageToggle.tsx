import { useAppDispatch, useAppSelector, type state } from "@/general/store";
import { changeLanguage } from "@/general/settingsSlice";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function LanguageToggle() {
  const dispatch = useAppDispatch();
  const language = useAppSelector((state: state) => state.settings.language);

  function handleToggle(language: string) {
    if (language === "ru" || language === "en") {
      dispatch(changeLanguage({ language }));
    }
  }
  console.log("language", language);

  return (
    <Select
      onValueChange={(selectedValue) => {
        handleToggle(selectedValue);
      }}
      value={language}
    >
      <SelectTrigger>
        <SelectValue placeholder="Language" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="ru">Russian</SelectItem>
        <SelectItem value="en">English</SelectItem>
      </SelectContent>
    </Select>
  );
}
