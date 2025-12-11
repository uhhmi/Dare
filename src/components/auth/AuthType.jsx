import { Link } from "react-router-dom";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import { ArrowIcon } from "../utils/icons/UIcons.jsx";
import { AuthInput } from "../utils/Inputs.jsx";
import MessageContainer from "../utils/Message.jsx";
import SocialLogins from "../auth/SocialLogins.jsx";

import useFormValid from "../../hooks/useFormValid.js";
import useManagement from "../../hooks/useManagement.js";
import useAuth from "../../hooks/useAuth.js";
import useMessages from "../../hooks/ui/useMessages.js";

import PropTypes from "prop-types";

const Header = ({ type }) => {
  const { t } = useTranslation();
  const { management, setManagement } = useManagement();

  const toggleAuthState = () => {
    window.localStorage.setItem("authState", type === "register" ? "login" : "register");
    setManagement(type === "register" ? "login" : "register");
  };

  return <>
    <div className={`m-2 ${type === "register" ? "self-center lg:self-end" : "self-stretch"}`}>
      <button
        onClick={toggleAuthState}
        disabled={management !== type}
        className={`flex items-center lg:gap-2 m-auto lg:m-0 p-2 
          text-bland-shadow rounded-lg hover:cursor-pointer 
          ${type === "register" 
            ? `shadow shadow-indigo-500 hover:shadow-indigo-600
                dark:shadow-sky-500 dark:hover:shadow-sky-400` 
            : `shadow-inner shadow-emerald-500 dark:shadow-green-500 
                hover:shadow-emerald-600 dark:hover:shadow-green-400`
          }`}
      >
        <em className={`font-Tangerine text-3xl ${type === "register" ? "" : "order-2"}`}>
          {type === "register" ? t("loginSign") : t("registerSign")}
        </em>
        <div className={`hidden size-8 lg:inline-block ${type === "register" ? "" : "order-1"}`}>
          <ArrowIcon direction={type === "register" ? "right" : "left"}/>
        </div>
      </button>
    </div>

    <h1 className="m-2 font-Ballet text-6xl text-center text-bland-shadow">
      <Link to="/">Dare</Link>
    </h1>
    <p className="m-2 font-semibold text-center text-gray-400">{t("dareMoto")}</p>
    
    {type === "register" && (
      <p className="p-2 mx-auto max-w-96 font-Tangerine text-3xl tracking-wide text-center shadow-md dark:text-gray-300 dark:shadow-none">
        {t("registerAuth")}
      </p>
    )}
  </>
};

const FormFields = ({ type, inputs }) => {
  const { t } = useTranslation();
  const { management } = useManagement();
  const { updateFormData, formData, errors } = useFormValid();
  const { register, login } = useAuth();
  const { showMessage } = useMessages();

  const handleChange = useCallback((e) => {
    updateFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value.trim()
    }));
  }, [updateFormData]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const action = type === "register" ? register : login;
    action({ data: formData, showMessage });
  }, [type, formData, register, login, showMessage]);

  return <form 
    onSubmit={handleSubmit} 
    method="POST"
  >
    <fieldset className="font-Manjari" disabled={management !== type}>
      {inputs?.map(input => (
        <AuthInput
          key={input.id}
          type={input.type}
          id={input.id}
          value={formData[input.id]}
          errors={errors}
          onChange={handleChange}
        />
      ))}
      
      <button
        disabled={(Object.keys(errors).length && type === "register") > 0 ? true : false}
        type="submit"
        className={`m-2 p-2 w-full font-Tangerine font-semibold text-3xl text-bland-shadow tracking-wide rounded-md hover:cursor-pointer
          ${type === "register" 
            ? 
              `shadow-inner shadow-emerald-500 dark:shadow-green-500 
              hover:shadow-emerald-600 dark:hover:shadow-green-400` 
            : 
              `shadow shadow-indigo-500 hover:shadow-indigo-600
                dark:shadow-sky-500 dark:hover:shadow-sky-400`
          } 
        `}
      >
        {type === "register" ? t("registerInput") : t("loginInput")}
      </button>
    </fieldset>
  </form>
};

const AuthType = ({ type, inputs }) => {
  const { management } = useManagement();
  const { messages } = useMessages();

  return <section className={`relative flex-col items-center gap-4 m-5 lg:w-full ${ management !== type ? "hidden lg:flex" : "flex"}`}>

    { management === type && <MessageContainer messages={messages} /> }

    <Header type={type}/>
    <FormFields inputs={inputs} type={type} />
        
    { type === "login" &&
      <ul className="flex gap-5 justify-self-start">
        <SocialLogins /> 
      </ul>
    }
  </section>
};

export default AuthType;

AuthType.propTypes = {
  type: PropTypes.string.isRequired,
  inputs: PropTypes.array.isRequired
};

FormFields.propTypes = {
  type: PropTypes.string.isRequired,
  inputs: PropTypes.array.isRequired
};
