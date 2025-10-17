import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { CollectIcon, RecordIcon, SearchIcon, ArrowIcon } from "../../icons/UIcons.jsx";
import { SearchBar } from "../../Search.jsx";
import AsideIcon from "./AsideIcons.jsx";

import PropTypes from "prop-types";

function Aside ({ asideState }) {
  const { t } = useTranslation();
  const [ searchActive, setSearchActive ] = useState(false);
  const [ windowWidth, setWindowWidth ] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!asideState) setSearchActive(false)
  }, [asideState])

  return <aside 
    className={`fixed z-10 inline-block h-screen 
      font-Manjari font-semibold text-sm 
      text-bland-shadow scale-90 md:scale-100 
      ${ asideState ? "translate-x-0" : "-translate-x-full"}
      transition-transform duration-500 ease-in-out
    `}
  >
    <div className="my-10 md:my-20">
      
      {
        windowWidth < 768 && (
          <button
            onClick={() => setSearchActive(prevState => !prevState)} 
            className={`md:hidden fixed top-12 mx-1 my-5 py-3 
              bg-blando-100 rounded-md 
              ${asideState && searchActive ? "translate-x-0" : "-translate-x-full"} 
              transition-transform duration-500 ease-in-out base_border`}
          >
            <ArrowIcon direction="left"/>
          </button>
        )
      }
    
      <button 
        onClick={() => setSearchActive(prevState =>  !prevState)} 
        className={`my-4 p-2 bg-blando-100 rounded-lg
          ${asideState && searchActive ? "-translate-x-full md:translate-x-0 " : "translate-x-0"}  
          transition-transform duration-500 ease-in-out base_border`}
      >
        <span className="flex flex-col items-center p-2 
          bg-bland-shadow/15 hover:bg-bland-shadow/20 
          rounded-lg hover:cursor-pointer transition-colors duration-300 ease-in-out"
        >
          <SearchIcon />  
          <em>{t("search")}</em>
        </span>
      </button>

      <div className={`fixed top-14 md:top-24 left-10 md:left-24 bg-blando-100 rounded-lg 
          ${searchActive && asideState ? "max-[349px]:w-xs w-sm md:w-lg opacity-100 pointer-events-auto" : "w-0 opacity-0 pointer-events-none"}
          base_border sbar_transition`}
      >
        <SearchBar isOpen={searchActive && asideState} className="top-20"/>
      </div>

      <ul className="flex flex-col gap-4 px-2 py-4 bg-blando-100 rounded-lg base_border">
        <AsideIcon to="/collect" iconComponent={<CollectIcon />} iconName={t("collect")} />
        <AsideIcon to="/records" iconComponent={<RecordIcon />} iconName={t("records")}/>
      </ul>
    </div>
  </aside>
};

export default Aside;

Aside.propTypes = {
  asideState: PropTypes.bool.isRequired
};