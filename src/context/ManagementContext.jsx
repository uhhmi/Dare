import { createContext, useState } from "react";
import PropTypes from "prop-types";

// eslint-disable-next-line react-refresh/only-export-components
export const ManagementContext = createContext();

export function ManagementProvider ({ children }) {
  const authState = localStorage.getItem("authState") || "register";
  const [ management, setManagement ] = useState(authState);
  
  return <ManagementContext.Provider
    value={{
      management,
      setManagement
    }}
    >
      {children}
    </ManagementContext.Provider>
};

ManagementProvider.propTypes = {
  children: PropTypes.node
};