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

// В index.html есть спиннер, здесь мы его удаляем
hidePreloader();
