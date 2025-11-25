import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation("home"); // namespace
  return (
    <Card className="flex flex-col gap-y-6 shadow-lg mx-auto w-full max-w-4xl">
      <CardHeader>
        <div className="flex md:flex-row flex-col justify-between items-center mb-2">
          <CardTitle className="font-extrabold text-gray-900 dark:text-gray-50 text-2xl md:text-3xl">
            {t("projectName")}
          </CardTitle>
          <Badge
            variant="outline"
            // класс тоже можно держать в переводах, чтобы при желании менять цвет
            className="bg-green-100 dark:bg-green-900 px-3 py-1 rounded-full text-green-800 dark:text-green-200 text-sm"
          >
            {t("projectStatus")}
          </Badge>
        </div>
        <CardDescription className="text-gray-600 dark:text-gray-400 text-lg leading-8">
          {t("projectDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {/* ─── Секция «Цели» ─── */}
          <div>
            <h3 className="mb-3 font-bold text-gray-800 dark:text-gray-100 text-2xl">
              {t("goals.title")}
            </h3>
            <p className="mb-4 text-gray-700 dark:text-gray-300 leading-7">
              {t("goals.paragraph")}
            </p>
            <ul className="space-y-2 pl-4 text-gray-700 dark:text-gray-300 list-none list-outside md:list-disc md:list-inside">
              <li>{t("goals.items.migration")}</li>
              <li>{t("goals.items.shadcn")}</li>
              <li>{t("goals.items.performance")}</li>
              <li>{t("goals.items.state")}</li>
            </ul>
          </div>

          {/* ─── Секция «Технологический стек» ─── */}
          <div>
            <h3 className="mb-3 font-bold text-gray-800 dark:text-gray-100 text-2xl">
              {t("stack.title")}
            </h3>
            <div className="gap-4 grid grid-cols-1 md:grid-cols-2 text-gray-700 dark:text-gray-300">
              <p className="bg-gray-50 dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-md font-mono">
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {t("stack.frontend.label")}
                </span>{" "}
                {t("stack.frontend.value")}
              </p>
              <p className="bg-gray-50 dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-md font-mono">
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {t("stack.state.label")}
                </span>{" "}
                Redux.
              </p>
              <p className="bg-gray-50 dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-md font-mono">
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {t("stack.testing.label")}
                </span>{" "}
                {t("stack.testing.value")}
              </p>
              <p className="bg-gray-50 dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-md font-mono">
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {t("stack.cicd.label")}
                </span>{" "}
                {t("stack.cicd.value")}
              </p>
            </div>
          </div>

          {/* ─── Цитата ─── */}
          <blockquote className="py-2 pl-4 border-l-4 border-lime-500 rounded-r-lg text-gray-700 dark:text-gray-300 italic">
            "{t("quote.text")}"
            <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm not-italic">
              — {t("quote.author")}
            </p>
          </blockquote>

          {/* ─── Кнопки действий ─── */}
          <div className="flex flex-wrap gap-4 pt-4 border-gray-200 dark:border-gray-700 border-t">
            <Button variant="ghost">{t("actions.goToProject")}</Button>
            <Button variant="default">{t("actions.edit")}</Button>
            <Button variant="secondary">{t("actions.archive")}</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
