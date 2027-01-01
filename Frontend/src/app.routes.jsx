import { createBrowserRouter, Navigate } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Documents from "./features/documents/pages/Documents";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <Navigate to="/documents" replace />,
  },
  {
    path: "/documents",
    element: (
      <Protected>
        <Documents />
      </Protected>
    ),
  },
]);
