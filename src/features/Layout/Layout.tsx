import { Navigate, Outlet, useLocation } from "react-router-dom";
import { NavigatePanel } from "@/features/NavigatePanel/NavigatePanel";
import { Suspense } from "react";
import { Loading } from "../../components/Loading/Loading";
import { useAppDispatch, useAppSelector } from "../../general/store";
import { login } from "../../general/authenticationSlice";
import { Toaster } from "@/components/ui/sonner";

export function LayoutMain() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const theme = useAppSelector((state) => state.settings.currentTheme);

  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const authStatus = useAppSelector((state) => state.auth.authStatus);
  console.log("isAuthenticated в LayoutMain", isAuthenticated);

  // Если пользователь не авторизован, перенаправляем на страницу входа
  if (!isAuthenticated && authStatus === "failed") {
    // В React Router v6+ для перенаправления используется Navigate
    return <Navigate to="/login" replace />; // 'replace' предотвращает добавление /login в историю браузера
  } else if (authStatus === "idle") {
    dispatch(login());
    console.log("Запуск первичной авторизации", authStatus);
    return <Loading />;
  }
  console.log(authStatus);
  //pt-30 sm:pt-20
  return (
    <>
      <NavigatePanel />
      <Suspense key={location.pathname} fallback={<Loading />}>
        {/* Скрытая панель, для правильных отступов */}
        <NavigatePanel fixed={false} />

        <main className="w-full">
          <div className="ml-auto mr-auto pb-4">
            <Outlet /> {/* Здесь будут рендериться компоненты ваших роутов */}
          </div>
        </main>
      </Suspense>
      <Toaster theme={theme} />
    </>
  );
}
