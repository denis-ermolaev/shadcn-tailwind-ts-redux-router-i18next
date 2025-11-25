import { createBrowserRouter } from "react-router-dom";
import { LayoutMain } from "../features/Layout/Layout";
import { lazy, Suspense } from "react";
import { fetchUserById, fetchUsers } from "@/features/User/connectServer";
import { Loading } from "@/components/Loading/Loading";

const Home = lazy(() => import("@/pages/Home"));
const Form = lazy(() => import("@/pages/Form"));
const View = lazy(() => import("@/pages/View"));
const UserDetails = lazy(() => import("@/pages/UserDetails"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const Login = lazy(() => import("@/pages/Login"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutMain />,
    children: [
      { index: true, element: <Home /> },
      { path: "form", element: <Form />, loader: fetchUsers },
      {
        path: "user-details/:userId",
        element: <UserDetails />,
        loader: fetchUserById,
      },
      { path: "view", element: <View /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "login",
    element: (
      <Suspense key="Loading" fallback={<Loading />}>
        <Login />
      </Suspense>
    ),
  },
]);
