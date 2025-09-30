import { useContext } from "react";
import { ManagementContext } from "../context/ManagementContext.jsx";

// AuthManagement only used in AuthManagement -> AuthType < Header / FormFields
// Quick advice: setManagement is only used in Header component INSIDE AuthType.jsx
function useManagement () {
  const { management, setManagement } = useContext(ManagementContext);
  
  return { management, setManagement };
};

export default useManagement;
