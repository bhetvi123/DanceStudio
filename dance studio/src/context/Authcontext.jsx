
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();


export function AuthProvider({ children }) {
  
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token"); 
    const email = localStorage.getItem("loggedInEmail");
    
    if (token && email) setUser({ email });
  }, []);

 
  const login = (email) => {

    const token = Math.random().toString(36).substring(2);

  
    localStorage.setItem("token", token);
    localStorage.setItem("loggedInEmail", email);


    setUser({ email });
  };

 




  const logout = () => {
    
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInEmail");

   
    setUser(null);
  };


  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
