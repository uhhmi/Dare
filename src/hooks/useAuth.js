/* eslint-disable react-hooks/exhaustive-deps */

import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useCallback } from "react";
import { t } from "i18next";
import { AuthContext } from "../context/AuthContext.jsx"
import axiosInstance from "../services/axios/axios";

function useAuth() {
  const navigate = useNavigate();
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    const responseInterceptor = axiosInstance.interceptors.response.use(
      (res) => { return res; },
      (err) => {
        if (err.response?.status === 403) {
          clientLogout();
        }
        return Promise.reject(err);
      }
    );
    return () => axiosInstance.interceptors.response.eject(responseInterceptor);

  }, []);

  const register = useCallback(({ data, showMessage }) => {
    axiosInstance.post("authentication/create/", {
      email: data.register_email,
      password: data.register_password
    }).then(res => {
      if (res.status === 201) {
        showMessage({ type: "success", message: t("msgRSuccess")});
      }
    }).catch(err => {

      if (err.response.status === 400 ) {
        if (err.response.data.email[0] === "dare user with this email already exists.") {
          showMessage({ type: "error", message: t("msgREmailFailure")});
        } else {
          showMessage({ type: "error", message: t("msgRFailure")});
        }
      }

      if (err.response.status === 500) {
        showMessage({ type: "error", message: t("msgRServerFailure")});
      }
    });
  }, []);

  const login = useCallback(({ data, showMessage }) => {
    axiosInstance.post("authentication/token/", {
      grant_type: "password",
      client_id: import.meta.env.VITE_CLIENT_ID,
      client_secret: import.meta.env.VITE_CLIENT_SECRET,
      username: data.login_email,
      password: data.login_password,
    })
    .then(res => {
      console.log(res)
      if (res.status === 200 && res.statusText === "OK") {
        setIsAuthenticated(true);
        localStorage.setItem("isAuthenticated", JSON.stringify(true));
        navigate("/");
        showMessage({ type: "success", message: t("msgLSuccess")});
      }
    }).catch(err => {
      console.log(err)
      if (err.response.status === 404 && err.response.data.description === "Invalid email, doesn't exists") 
        showMessage({ type: "error", message: t("msgLEmailFailure")});

      else if (err.response.status === 400 && err.response.data.description === "Invalid credentials given.")
        showMessage({ type: "error", message: t("msgLEmailFailure")});

      else
        showMessage({ type: "error", message: t("msgLPasswordFailure")});
    });
  }, []);

  const clientLogout = useCallback(() => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuthenticated");
    navigate("/", { replace: true });
  },[]);

  const revokeAuth = useCallback(async () => {
    try {
      const res = await axiosInstance.post("authentication/revoke/", {
        token_type_hint: "refresh_token",
        client_id: import.meta.env.VITE_CLIENT_ID
      })

      if (res.status === 204)
        if (isAuthenticated) {
          clientLogout();
        }
    } catch {
      clientLogout();
    }
  }, []) 

  return { isAuthenticated, setIsAuthenticated, register, login, revokeAuth };
}

export default useAuth;
