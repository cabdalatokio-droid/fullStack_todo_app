import {
  useState,
  useCallback,
  useEffect,
} from "react";
import { useNavigate } from "react-router";
import { UserContext } from "./user-context";
import { getCurrentUser, logOutUser } from "../Services/apiRequests";

export const UserProvider = ({ children }) => {
  const [{ user, loading }, setAuth] = useState({
    user: null,
    loading: true,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const { data } = await getCurrentUser();
        const currentUser = data.user;

        setAuth({ user: currentUser, loading: false });
      } catch {
        // A missing, expired, or invalid session means the user is logged out.
        setAuth({ user: null, loading: false });
      }
    };

    restoreSession();
  }, []);

  // Listen for server-side session revocation from the axios interceptor
  useEffect(() => {
    const handler = (event) => {
      if (event.type === "auth:unauthorized") {
        setAuth({ user: null, loading: false });
        navigate("/login", { replace: true });
      }
    };
    window.addEventListener("auth:unauthorized", handler);
    return () => window.removeEventListener("auth:unauthorized", handler);
  }, [navigate]);

  const login = useCallback((userData) => {
    setAuth({ user: userData, loading: false });
  }, []);

  const logOut = useCallback(async () => {
    try {
      await logOutUser();
    } catch (error) {
      console.error("Server logout failed:", error);
    } finally {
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
