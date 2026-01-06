import { createContext, useState, useEffect } from "react";
import PropTypes from "prop-types";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export function AuthProvider ({ children }) {

  const authenticated = JSON.parse(localStorage.getItem("isAuthenticated"));
  const [ isAuthenticated, setIsAuthenticated ] = useState(authenticated ? authenticated : false);

  useEffect(() => {
    if (isAuthenticated) {
      setIsAuthenticated(authenticated)
    }
  }, [isAuthenticated, setIsAuthenticated, authenticated])

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      setIsAuthenticated,
      authenticated,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node
};
