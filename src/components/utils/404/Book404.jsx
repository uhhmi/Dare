import { useTranslation } from "react-i18next";

import { NotFound } from "../icons/UxIcons.jsx";

function Book404 () {
  const { t } = useTranslation()
  return (
    <div className="mx-auto my-10 p-5 size-fit bg-bland font-Monserrat text-bland-shadow rounded-md base_border">
      <h2 className="text-4xl text-center">404</h2>
        <NotFound/>
      <p className="p-2 font-semibold">{t("book404")}</p>
    </div>
  )
};

export default Book404;
