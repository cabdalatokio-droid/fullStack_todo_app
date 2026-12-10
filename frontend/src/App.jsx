
import { Navigate, Route, Routes } from "react-router";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";

import AppLayout from "./layouts/Applayout";

const App = () => {
  return (
    <Routes>

      {/* Default route */}
      <Route
        path="/"
        element={<Navigate to="/home" replace />}
      />

      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected routes with shared layout */}
      <Route element={<AppLayout />}>

        <Route path="/home" element={<HomePage />} />

        {/* Add future dashboard pages here */}

      </Route>

    </Routes>
  );
};

export default App;
