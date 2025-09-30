import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Page404 () {
  const { t } = useTranslation()

  return <main className="h-screen grid gap-10 place-content-center dark:text-gray-300">

    <h1 className="font-Ballet text-7xl text-center">Dare</h1>
    <div className="flex gap-5 font-Manjari">
      <div className="p-5 [&>*]:mt-2 text-center">
        <h2 className="text-3xl">{t("404Page")}</h2>
        <p className="text-lg">{t("404PageParagraph")}</p>
        <Link to="/" className="text-lg text-blue-400 hover:text-blue-600 visited:text-purple-500">{t("404PageReturn")}</Link>
      </div>
    </div> 
  </main>
};

export default Page404