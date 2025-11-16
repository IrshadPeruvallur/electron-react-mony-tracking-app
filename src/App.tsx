import React from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import GlowCursor from "./components/ui/GlowCursor";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <GlowCursor 
        primaryColor="#8b5cf6" 
        secondaryColor="#7c3aed" 
        glowSize={300}
        dotSize={12}
        showTrail={true}
      />
      <RouterProvider router={router} />
    </Provider>
  );
};

export default App;
