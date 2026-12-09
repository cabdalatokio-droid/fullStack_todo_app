import Header from "./components/Header";
import { Navigate, Route, Routes } from "react-router";
import { useUser } from "./hooks/useUser";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";

const App = () => {
  const { user, loading } = useUser();

  return (
    <div>
      <Header />

      <Routes>
        <Route
          path="/"
          element={<Navigate to="/home" replace />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/home"
          element={
            loading ? (
              <p>Checking session...</p>
            ) : user ? (
              <HomePage />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
  );
};

export default App;