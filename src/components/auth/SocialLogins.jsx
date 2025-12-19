import { useTranslation } from "react-i18next";
import { LoginSocialGoogle, LoginSocialGithub } from "reactjs-social-login";

import { GoogleIcon, GithubIcon } from "../utils/icons/UxIcons.jsx";

import useAuth from "../../hooks/useAuth.js";
import useMessages from "../../hooks/ui/useMessages.js";


function SocialLogins () {

  const { t } = useTranslation();
  const { login } = useAuth();
  const { showMessage } = useMessages();

  const googleReject = ({ err }) => {
    const ignoredErrors = ["popup_closed", "popup_failed_to_open"];
    const type = err.data?.type;

    if (!ignoredErrors.includes(type)) 
      showMessage({ type: "error", message: t("msgLDenied")});
    else if (type === "popup_failed_to_open") 
      showMessage({ type: "warning", message: t("msgLPopupDenied")})
  };

  return (
    <>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95">
        <LoginSocialGoogle
          client_id={import.meta.env.VITE_GOOGLE_OAUTH2_ID}
          scope='https://www.googleapis.com/auth/userinfo.email'
          onResolve={(data) => {
            login({ provider: data?.provider, data: data.data?.access_token, showMessage})}}
          onReject={(err) => googleReject({ err })}
        >
          <GoogleIcon />
        </LoginSocialGoogle>
      </li>
    </>
  );
};

export default SocialLogins;
