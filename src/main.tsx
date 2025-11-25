import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./general/store.ts";
import { ThemeProvider } from "./features/Theme/ThemeProvider.tsx";
import "./i18n";
import { Loading } from "./components/Loading/Loading.tsx";

const hidePreloader = () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    // Добавляем класс 'hidden' для запуска CSS-анимации скрытия
    // preloader.classList.add("hidden-preloader");

    // Удаляем элемент из DOM только после завершения анимации скрытия
    // 'once: true' гарантирует, что слушатель будет вызван только один раз
    preloader.remove();
  }
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <Suspense fallback={<Loading />}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Suspense>
    </Provider>
  </StrictMode>
);

// setTimeout(hidePreloader, 100);
hidePreloader();
