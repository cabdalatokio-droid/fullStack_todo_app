import {
  useState,
  useCallback,
} from "react";
import { useNavigate } from "react-router";
import { UserContext } from "./user-context";

const getInitialAuth = () => {
  try {
    const storedUser = localStorage.getItem("user");
    const storedExpiration = localStorage.getItem("expiresIn");

    if (!storedUser || !storedExpiration) {
      return { user: null, loading: false };
    }

    const parsedUser = JSON.parse(storedUser);
    const expirationTime = Number(storedExpiration);

    if (
      Number.isFinite(expirationTime) &&
      Date.now() < expirationTime
    ) {
      return { user: parsedUser, loading: false };
    }

    localStorage.removeItem("user");
    localStorage.removeItem("expiresIn");
  } catch (error) {
    console.error("Failed to restore user:", error);

    localStorage.removeItem("user");
    localStorage.removeItem("expiresIn");
  }

  return { user: null, loading: false };
};

export const UserProvider = ({ children }) => {
  const [{ user, loading }, setAuth] = useState(getInitialAuth);

  const navigate = useNavigate();

  const login = useCallback((userData, expiresInSeconds) => {
    const seconds = Number(expiresInSeconds);

    if (!Number.isFinite(seconds) || seconds <= 0) {
      throw new Error("Invalid expiration time");
    }

    const expirationTime = Date.now() + seconds * 1000;

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("expiresIn", String(expirationTime));

    setAuth({ user: userData, loading: false });
  }, []);

  const logOut = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("expiresIn");

    setAuth({ user: null, loading: false });
    navigate("/login", { replace: true });
  }, [navigate]);

  return (
    <UserContext.Provider
      value={{ user, login, logOut, loading }}
    >
      {children}
    </UserContext.Provider>
  );
};
