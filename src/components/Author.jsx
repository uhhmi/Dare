import { useId, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { DataRow, CategoryDataRow } from "./utils/Rows.jsx";
import { FilterLanguage, FilterStatus } from "./utils/Inputs.jsx";
import Loading from "./utils/Loading.jsx";
import PaginatedItems from "./pagination/PaginatedItems.jsx";

import useAuthorBooks from "../hooks/books/useAuthorBooks.js";
import useFilters from "../hooks/books/useFilters.js";

import PropTypes from "prop-types";

const AuthorComponent = ({ data }) => {

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  const { t } = useTranslation();

  const { books, loading } = useAuthorBooks({ slug: data.slug });
  const { filteredBooks, toggleStatus, toggleLanguage } = useFilters({ books: books });

  const filtersId = useId();

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filterSection = (
    <div className="self-center sm:self-end m-2 p-2 bg-bland font-Manjari font-semibold text-sm md:text-base [&_div]:flex [&_div]:gap-10 ">
      <FilterStatus filtersId={filtersId} toggle={toggleStatus} />
      <FilterLanguage filtersId={filtersId} toggle={toggleLanguage} />
    </div>
  );

  return <article 
    className="md:p-5 wrap" 
    style={{ 
      "display": "grid",
      "gridTemplateColumns": "repeat(2, minmax(fit-content, 1fr))",
      "gridTemplateRows": "repeat(2, minmax(fit-content, 1fr))",
      "gap": "1rem"
    }}
  >
    <img
      src={data.picture}
      alt={`Author: ${data.name}`}
      className="lg:row-start-1 lg:col-start-1 justify-self-center my-5 lg:m-5 p-5 w-xs md:w-sm rounded-md"
    />

    <div className="lg:row-start-1 lg:col-start-2 lg:flex lg:items-center lg:size-full">
      <div className="m-5 p-5 bg-bland dark:text-gray-300 rounded-md shadow-md shadow-bland-shadow/25">
        <h1 className="my-2 py-2 font-Funnel text-center lg:text-start text-xl md:text-2xl lg:text-3xl text-bland-shadow">
          {data.name}
        </h1>
        <p className="font-Montserrat lg:ml-5 text-sm">
          {data.context}
        </p>
      </div>

      {isDesktop && filterSection}
    </div>

    <div className="overflow-x-auto lg:row-start-2 lg:col-start-1 lg:col-span-1 m-2 h-fit">
      <table className="lg:max-w-md dark:text-gray-300 bg-bland rounded-md shadow-md shadow-bland-shadow/25">
        <tbody>
          <DataRow headData={t("born")} data={data.born} />
          <DataRow headData={t("died")} data={data.died} />
          <DataRow headData={t("nationality")} data={data.nationality} />
          <CategoryDataRow headData={t("genres")} data={data.genres} />
          <CategoryDataRow headData={t("themes")} data={data.themes}/>
        </tbody>
      </table>

      {!isDesktop && filterSection}
    </div>

    <section className="lg:row-start-2 lg:col-start-2 h-fit bg-bland">
      {
        loading 
          ? <Loading /> 
          : <PaginatedItems items={filteredBooks} source="author"/>     
      }
    </section>
  </article>
}

export default AuthorComponent;

AuthorComponent.propTypes = {
  data: PropTypes.object.isRequired
}
