import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { MenuIcon, LoginIcon } from "../icons/UIcons.jsx";

import useAuth from "../../../hooks/useAuth.js";
import useVisible from "../../../hooks/ui/useVisible.js";

import PropTypes from "prop-types";

function Nav ({ toggleAside }) {
  const { isAuthenticated, revokeAuth } = useAuth();

  const { t } = useTranslation();
  const visible = useVisible();

  const clickRegister = () => {
    localStorage.setItem("authState", "register");
  }
  const clickLogin = () => {
    localStorage.setItem("authState", "login");
  }

  const clickLogout = () => {   
    if (isAuthenticated) {
      revokeAuth();
    }
  }

  return <nav className={`fixed z-20 top-0 w-full bg-bland
    transition-transform duration-300 ease-in-out
    ${visible ? "translate-y-0" : "-translate-y-full"}`}>
      { 
        isAuthenticated && 
        <button 
          onClick={toggleAside} 
          className="m-2 p-2 float-left rounded-lg 
            hover:cursor-pointer hover:scale-125 
            transition-transform ease-in-out duration-500"
        >
          <MenuIcon />
        </button> 
      } 
      

      <div className="wrap flex items-end justify-evenly sm:gap-10">
        <h1 className="m-1 p-1 font-Ballet text-4xl text-bland-shadow md:text-5xl"><Link to="/">Dare</Link></h1>
          
        <div className={`${ !isAuthenticated && "flex"}`}>
          {
            isAuthenticated 
              ?
                <button 
                  onClick={clickLogout} 
                  className="m-2 py-1 px-2 gap-2 leading-10 
                    shadow-inner shadow-rose-600 hover:shadow-rose-700 
                    hover:cursor-pointer transition-shadow duration-500 rounded-md"
                >
                  <i className="self-center pr-2 font-Tangerine text-2xl md:text-3xl hover:text-rose-600 dark:text-gray-300 tracking-wide transition-colors duration-500">Log out</i>
                </button>
              :
                <>
                  <Link 
                    to="/authentication/management" 
                    onClick={clickRegister} 
                    className="m-2 p-1 gap-2 leading-10 truncate rounded-md
                      shadow-inner shadow-emerald-500 hover:shadow-emerald-600
                      dark:shadow-green-500 dark:hover:shadow-green-400
      
                      transition-shadow duration-500"
                    >
                    <i className="self-center pr-2 font-Tangerine font-bold text-2xl md:text-3xl dark:text-gray-300 tracking-wide">{t("registerSign")}</i>
                  </Link>
                  <Link 
                    to="/authentication/management" 
                    onClick={clickLogin} 
                    className="flex m-2 p-1 items-center gap-2 truncate rounded-md 
                      shadow shadow-indigo-500 hover:shadow-indigo-600
                      dark:shadow-sky-500 dark:hover:shadow-sky-400 
                      transition-shadow duration-500"
                  >
                    <i className="font-Tangerine font-bold text-2xl md:text-3xl dark:text-gray-300 tracking-wide">{t("loginSign")}</i> <LoginIcon />
                  </Link>
                </>
            } 
        </div>
      </div>
      
    </nav>
}

export default Nav;

Nav.propTypes = {
  toggleAside: PropTypes.func.isRequired
};
