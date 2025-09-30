import { useTranslation } from "react-i18next";
import { NotFound } from "../icons/UxIcons.jsx";

function Sign404 ({ type }) {
  const { t } = useTranslation()
  return (
    <div className="mx-auto my-10 p-5 size-fit bg-bland font-Monserrat text-bland-shadow rounded-md base_border">
      <h2 className="text-4xl text-center">404</h2>
        <NotFound/>
      <p className="p-2 font-semibold">{t("404BookParagraph")}</p>
    </div>
  )
} 

export default Sign404;
