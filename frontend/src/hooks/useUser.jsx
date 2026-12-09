import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useNavigate } from "react-router";

const userContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const logOut = useCallback(() => {
    localStorage.removeItem("expiresIn");
    localStorage.removeItem("user");
    navigate("/login");
    setUser(null);
  }, [navigate]);

  useEffect(() => {

    const storedUser = JSON.parse(localStorage.getItem("user"));
    const expirationTime = Number(localStorage.getItem("expiresIn"));

    if (storedUser && expirationTime) {
      const currentTime = new Date().getTime();
      if (currentTime < expirationTime) {
        setUser(storedUser);
      } else {
        logOut();
      }
       setLoading(false);
    }
  }, []);

  const login = ( data, expiresIn ) => {
    const expirationTime = Date.now() + expiresIn * 1000;

    localStorage.setItem("user", JSON.stringify(data));
    localStorage.setItem("expiresIn", expirationTime.toString());

    setUser(data);
  };

  return (
    <userContext.Provider value={{ user, login, logOut,loading}}>
      {children}
    </userContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(userContext);

  if (context === null) {
    throw new Error("useUser must be used inside UserProvider");
  }

  return context;
};

export default userContext;
