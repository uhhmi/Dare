import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation(); 

  return <footer id="footer" className="relative bottom-0 flex flex-col lg:flex-row justify-center gap-5 p-5 text-bland-shadow wrap">
    <div className="flex-1 p-5 border-2 border-dashed">
      <h5 className="font-Tangerine font-semibold text-4xl text-center underline">{t("aboutDare")}</h5>
      <p className="my-4 font-Manjari text-center leading-7">
        {t("footerExcerpt1")}
        <br />
        {t("footerExcerpt2")}
        <br />
        {t("footerExcerpt3")}
      </p>
    </div>

    <div className="flex-1 p-5 border-2 border-dashed">
      <h5 className="font-Tangerine font-semibold text-4xl text-center underline">{t("privacy")}</h5>
      <p className="my-4 font-Manjari text-center">
        {t("footerExcerpt4")}
        <br />
        {t("footerExcerpt5")}
        <br />
        {t("footerExcerpt6")}
        <br />
        {t("footerExcerpt7")}
        <br />
        {t("footerExcerpt8")}
      </p>
    </div>

    <div className="flex-1 p-5 border-2 border-dashed">
      <h5 className="font-Tangerine font-semibold text-4xl text-center underline">{t("contact")}</h5>
      <p className="my-4 font-Manjari text-center leading-10">
        {t("footerExcerpt9")}
        <br />
        {t("footerExcerpt10")}
        <br />
        <strong>{t("footerExcerpt11")}</strong>
      </p>
    </div>
  </footer> 
};

export default Footer;
