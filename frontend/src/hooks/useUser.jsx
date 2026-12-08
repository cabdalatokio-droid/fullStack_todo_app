
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const logOut = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("expirationTime");

    setUser(null);
    navigate("/login");
  }, [navigate]);

  useEffect(()=>{
     const storedUser=JSON.parse(localStorage.getItem("user"));
     const expirationTime=Number(localStorage.getItem("expiresIn"));
     if(storedUser&&expirationTime){
       const currentTime=new Date().getTime();
       if(currentTime<expirationTime){
        setUser(storedUser)
       }
       else{
        logOut();
       }
     }
   },[logOut])

  const login = (userData, expiresIn) => {
    const expirationTime = Date.now() + expiresIn * 1000;

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem(
      "expirationTime",
      expirationTime.toString()
    );

    setUser(userData);
  };

  return (
    <UserContext.Provider value={{ user, login, logOut }}>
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

export default User;
