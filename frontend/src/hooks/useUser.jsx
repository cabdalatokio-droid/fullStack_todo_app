import {
  useState,
  useCallback,
  useEffect,
} from "react";
import { useNavigate } from "react-router";
import { UserContext } from "./user-context";
import { getCurrentUser, logOutUser } from "../Services/apiRequests";

const getInitialAuth = () => {
  try {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      return { user: null, loading: true };
    }

    return { user: JSON.parse(storedUser), loading: true };
  } catch (error) {
    console.error("Failed to restore user:", error);

    localStorage.removeItem("user");
  }

  return { user: null, loading: true };
};

export const UserProvider = ({ children }) => {
  const [{ user, loading }, setAuth] = useState(getInitialAuth);

  const navigate = useNavigate();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const { data } = await getCurrentUser();
        const currentUser = data.user;

        localStorage.setItem("user", JSON.stringify(currentUser));
        setAuth({ user: currentUser, loading: false });
      } catch (error) {
        // A missing, expired, or invalid session means the user is logged out.
        localStorage.removeItem("user");
        localStorage.removeItem("expiresIn");
        setAuth({ user: null, loading: false });
      }
    };

    restoreSession();
  }, []);

  const login = useCallback((userData) => {
    localStorage.setItem("user", JSON.stringify(userData));

    setAuth({ user: userData, loading: false });
  }, []);

  const logOut = useCallback(async () => {
    try {
      await logOutUser();
    } catch (error) {
      console.error("Server logout failed:", error);
    } finally {
      localStorage.removeItem("user");
      localStorage.removeItem("expiresIn");
      setAuth({ user: null, loading: false });
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  return (
    <UserContext.Provider
      value={{ user, login, logOut, loading }}
    >
      {children}
    </UserContext.Provider>
  );
};
