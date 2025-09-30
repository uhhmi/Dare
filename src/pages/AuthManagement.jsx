import { useEffect } from "react"
import useManagement from "../hooks/useManagement.js"
import AuthType from "../components/auth/AuthType.jsx"
// import axiosInstance from "../services/axios.js"

import PropTypes from "prop-types"

function AuthManagement () {
  const { management } = useManagement();

  useEffect(() => {
    window.localStorage.removeItem("authState");
  }, []);

  return <main className="relative lg:overflow-hidden lg:flex h-dvh">
    <AuthType 
      type="register" 
      inputs={[
        { type: "email", id: "register_email" },
        { type: "password", id: "register_password" },
        { type: "confirmPassword", id: "register_password_confirmation" }
      ]}
    />

    <AuthType 
      type="login"  
      inputs={[
        { type: "email", id: "login_email" },
        { type: "password", id: "login_password" }
      ]}
    />
   
    {/* Canvas elements - only visible on md and above */}
    <div className="hidden lg:block">
      <div className={`
        canvas slide absolute w-full lg:w-2/4
        ${management === "register" ? "lg:-left-2/4" : "lg:left-0 inverted_canvas--shadow"}
      `}/>
      <div className={`
        canvas--inverted slide absolute w-full md:w-2/4
        ${management === "login" ? "lg:left-full" : "lg:left-2/4 canvas--shadow"}
      `}/>
    </div>
  </main>
};

export default AuthManagement;

AuthType.propTypes = {
  type: PropTypes.string,
  inputs: PropTypes.array
};
