import { LoginSocialFacebook, LoginSocialGithub, LoginSocialGoogle } from "reactjs-social-login"

import { GoogleIcon, GithubIcon, FacebookIcon } from "../utils/icons/UxIcons.jsx"

function SocialLogins () {
  return (
    <>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95">
        <LoginSocialFacebook
          appId={import.meta.env.VITE_FACEBOOK_ID}
          onResolve={(res) => console.log(res)}
          onReject={(err) => console.log(err)}
        >
          <FacebookIcon />
        </LoginSocialFacebook>
      </li>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95">
        <LoginSocialGoogle
          client_id={import.meta.env.VITE_GOOGLE_ID}
          onResolve={(res) => console.log(res)}
          onReject={(err) => console.log(err)}
        >
          <GoogleIcon />
        </LoginSocialGoogle>
      </li>
      <li className="rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:backdrop-brightness-95"> 
        <LoginSocialGithub>
          <GithubIcon />
        </LoginSocialGithub>
      </li>
    </>
  )
}

export default SocialLogins