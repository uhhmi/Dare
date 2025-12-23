/* eslint-disable react-hooks/exhaustive-deps */

import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useCallback } from "react";
import { t } from "i18next";

import { AuthContext } from "../context/AuthContext.jsx"

import useMessages from "../hooks/ui/useMessages.js";
import axiosInstance from "../services/axios/axios";

function useAuth() {
  const navigate = useNavigate();
  
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);

  const { showMessage } = useMessages();

  useEffect(() => {
    const responseInterceptor = axiosInstance.interceptors.response.use(
      (res) => { return res; },
      (err) => {
        if (err.response?.status === 403) {
          revokeAuth();
          showMessage({ type: "warning", message: t("msgPermissionDenied")});
        }
        return Promise.reject(err);
      }
    );
    return () => axiosInstance.interceptors.response.eject(responseInterceptor);

  }, []);

  const login = useCallback(async ({ provider = null, data }) => {
    try {
      let loginCredentials = {
        client_id: import.meta.env.VITE_CLIENT_ID,
      };

      if (provider) {
        loginCredentials = {
          ...loginCredentials,
          grant_type: "convert_token",
          backend: provider,
          token: data,
        };  
      } else {
        loginCredentials = {
          ...loginCredentials,
          grant_type: "password",
          username: data.login_email,
          password: data.login_password,
        };
      }

      const endpoint = provider
        ? "authentication/convert-token/"
        : "authentication/token/";

      const res = await axiosInstance.post(endpoint, loginCredentials);

      if (res.status === 200) {
        setIsAuthenticated(true);
        localStorage.setItem("isAuthenticated", "true");
        navigate("/");
        showMessage({ type: "success", message: t("msgLSuccess") });
      }

    } catch (err) { 

      const status = err.response?.status;
      const error = err.response?.data?.error;
      const desc = err.response?.data?.error_description; 

      if (status === 404 && desc === "Invalid email, doesn't exists")
        showMessage({ type: "error", message: t("msgLEmailFailure") });

      else if (status === 400 && desc === "Invalid credentials given.") 
        showMessage({ type: "error", message: t("msgLPasswordFailure")});

      else if (status === 400 && error === "access_denied")
        showMessage({ type: "error", message: t("msgLDenied")});

      else if (status === 429)
        showMessage({ type: "warning", message: t("msgLThrottled")});
      
      else {
        showMessage({ type: "info", message: t("msgLFailure")});
      }
    }
  }, []);

  const register = useCallback(({ data }) => {
    axiosInstance.post("authentication/create/", {
      email: data.register_email,
      password: data.register_password
    }).then(res => {
      if (res.status === 201) {
        login({ data: { login_email: data.register_email, login_password: data.register_password }, showMessage});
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
          showMessage({ type: "info", message: t("msgLogout")});
        }
    } catch {
      clientLogout();
    }
  }, []) 

  return { isAuthenticated, setIsAuthenticated, register, login, revokeAuth };
}

export default useAuth;
