import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LoginSocialGoogle, LoginSocialGithub } from "reactjs-social-login";

import { GoogleIcon, GithubIcon } from "../utils/icons/UxIcons.jsx";

import useAuth from "../../hooks/useAuth.js";
import useMessages from "../../hooks/ui/useMessages.js";


function SocialLogins () {

  const { t } = useTranslation();
  const { login } = useAuth();
  const { showMessage } = useMessages();

  useEffect(() => {
    const handler = (e) => {
      if (e.origin !== import.meta.env.VITE_DOMAIN) return;

      if (e.data?.code) console.log("Successfully received from popup", e.data)
    };
  
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [])

  return (
    <>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95">
        <LoginSocialGoogle
          isOnlyGetToken
          client_id={import.meta.env.VITE_GOOGLE_OAUTH2_ID}
          onResolve={(data) => login({ provider: data.provider, data: data.access_token, showMessage})}
          onReject={() => showMessage({ type: "error", message: t("msgLFailure")})}
        >
          <GoogleIcon />
        </LoginSocialGoogle>
      </li>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95"> 
        <LoginSocialGithub
          isOnlyGetToken
          client_id={import.meta.env.VITE_GITHUB_OAUTH2_ID}
          client_secret={import.meta.env.VITE_GITHUB_OAUTH2_SECRET}
          redirect_uri="https://localhost:5173/auth/closer"
        >
          <GithubIcon />
        </LoginSocialGithub>
      </li>
    </>
  );
};

export default SocialLogins;
