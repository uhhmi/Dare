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

      if (e.data?.code) login({ provider: e.data?.provider, data: e.data?.code, showMessage}) 
      else showMessage({ type: "error", message: t("msgLFailure")});
    };
  
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) 

  const googleReject = ({ err }) => {
    const ignoredErrors = ["popup_closed", "popup_failed_to_open"];
    const type = err.data?.type;

    if (!ignoredErrors.includes(type))
      showMessage({ type: "error", message: t("msgLFailure")});
    console.error(err);
  };

  return (
    <>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95">
        <LoginSocialGoogle
          client_id={import.meta.env.VITE_GOOGLE_OAUTH2_ID}
          scope='https://www.googleapis.com/auth/userinfo.email'
          onResolve={(data) => {
            console.log("adsasdas", data)
            login({ provider: data?.provider, data: data.data?.access_token, showMessage})}}
          onReject={(err) => googleReject({ err })}
        >
          <GoogleIcon />
        </LoginSocialGoogle>
      </li>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95"> 
        <LoginSocialGithub
          client_id={import.meta.env.VITE_GITHUB_OAUTH2_ID}
          client_secret={import.meta.env.VITE_GITHUB_OAUTH2_SECRET}
          redirect_uri="https://localhost:5173/auth/closer"
          scope="read:user user:email"
        >
          <GithubIcon />
        </LoginSocialGithub>
      </li>
    </>
  );
};

export default SocialLogins;
