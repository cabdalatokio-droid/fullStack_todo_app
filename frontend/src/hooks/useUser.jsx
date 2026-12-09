import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useNavigate } from "react-router";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      const storedExpiration = localStorage.getItem("expiresIn");

      if (!storedUser || !storedExpiration) {
        return;
      }

      const parsedUser = JSON.parse(storedUser);
      const expirationTime = Number(storedExpiration);

      if (
        Number.isFinite(expirationTime) &&
        Date.now() < expirationTime
      ) {
        setUser(parsedUser);
      } else {
        localStorage.removeItem("user");
        localStorage.removeItem("expiresIn");
      }
    } catch (error) {
      console.error("Failed to restore user:", error);

      localStorage.removeItem("user");
      localStorage.removeItem("expiresIn");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((userData, expiresInSeconds) => {
    const seconds = Number(expiresInSeconds);

    if (!Number.isFinite(seconds) || seconds <= 0) {
      throw new Error("Invalid expiration time");
    }

    const expirationTime = Date.now() + seconds * 1000;

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("expiresIn", String(expirationTime));

    setUser(userData);
  }, []);

  const logOut = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("expiresIn");

    setUser(null);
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

export const useUser = () => {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error("useUser must be used inside UserProvider");
  }

  return context;
};

export default UserContext;