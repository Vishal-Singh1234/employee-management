import { createContext, useState } from "react";
import { employees, admin } from "../utils/LocalStorage";

// Keep AuthContext internal to this file to satisfy fast refresh rules
const AuthContext = createContext();
export { AuthContext };

const AuthProvider = ({ children }) => {
  const [userData] = useState({
    employees,
    admin,
  });

  return (
    <AuthContext.Provider value={userData}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
