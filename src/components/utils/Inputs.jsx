import { memo } from "react";
import { useTranslation } from "react-i18next";

import PropTypes from "prop-types";

export const AuthInput = memo(({ type, id, onChange, errors }) => {
  const { t } = useTranslation();

  const inputTypes = {
    email: {
      type: "email",
      label: "Email",
      name: "email",
      placeholder: t("emailInput")
    },
    password: {
      type: "password",
      label: t("passwordLabel"),
      name: "password",
      placeholder: t("passwordInput")
    },
    confirmPassword: {
      type: "password",
      label: t("confirmPasswordInput"),
      name: "confirmPassword",
      placeholder: t("confirmPasswordInput")
    },
  };

  const inputConfig = inputTypes[type] || inputTypes.text;
  
  return <div className="my-5 font-semibold dark:text-gray-300">
      <label htmlFor={id} className="dark:text-gray-200">
        {inputConfig.label}
      </label>
      <input
        required
        id={id}
        type={inputConfig.type} 
        name={inputConfig.name}
        placeholder={inputConfig.placeholder} 
        onChange={onChange}
        className="w-full py-2 px-4 ml-1.5
        bg-transparent rounded-md outline-none base_border"
      />
      {id === "register_email" && errors[inputConfig.name] && (
        <p className="text-rose-500 text-sm m-2">{errors.email}</p>
      )}
      {id === "register_password_confirmation" && errors[inputConfig.name] && (
        <p className="text-rose-500 text-sm m-2">{errors.confirmPassword}</p>
      )}
    </div>
});

export const FilterStatus = ({ filtersId, toggle }) => {
  const { t } = useTranslation();

  return <div className="flex justify-between m-2 p-2 text-bland-shadow">
    <label htmlFor={`${filtersId}-order`}>{t("order")}</label>
    <select 
      id={`${filtersId}-order`}
      onChange={(e) => toggle(e.target.value)}
      className="outline-none float-right ml-5 p-1.5 bg-blando-300 text-bland-shadow rounded base_border">
      <option value="Newest">{t("newest")}</option>
      <option value="Oldest">{t("oldest")}</option>
      <option value="A-Z">A - Z</option>
      <option value="Z-A">Z - A</option>
    </select>
  </div>
};

export const FilterLanguage = ({ filtersId, toggle }) => {
  const { t } = useTranslation();

  return <div className="flex justify-between m-2 p-2 text-bland-shadow">
    <label htmlFor={`${filtersId}-language`}>{t("language")}</label>
    <select 
      id={`${filtersId}-language`}
      onChange={(e) => toggle(e.target.value)}
      className="outline-none float-right ml-5 p-1.5 bg-blando-300 text-bland-shadow rounded base_border">
      <option value="all">{t("all")}</option>
      <option value="español">{t("spanish")}</option>
      <option value="english">{t("english")}</option>
    </select>
  </div>
};

AuthInput.propTypes = {
  type: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  errors: PropTypes.object
};

FilterStatus.propTypes = {
  filtersId: PropTypes.string.isRequired,
  toggle: PropTypes.func.isRequired
};

FilterLanguage.propTypes = {
  filtersId: PropTypes.string.isRequired,
  toggle: PropTypes.func.isRequired
};
