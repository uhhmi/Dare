import { useId } from "react";

import { useTranslation } from "react-i18next";
import { CategoryBanner } from "./utils/Items/CategoryItems.jsx";
import { FilterLanguage, FilterStatus } from "./utils/Inputs.jsx";
import PaginatedItems from "./pagination/PaginatedItems.jsx";

import useCategoryBooks from "../hooks/books/useCategoryBooks.js";
import useFilters from "../hooks/books/useFilters.js";

import PropTypes from "prop-types";

export const CategoryComponent = ({ category }) => {

  const { books } = useCategoryBooks({ category: category.slug });
  const { filteredBooks, toggleStatus, toggleLanguage } = useFilters({ books });

  const filtersId = useId();

  if (!category || !filteredBooks) return null;
  return <section className="flex flex-col gap-4 bg-bland">
    <img src={category.banner} alt={`${category.name} reference picture`} className="lg:mx-auto lg:w-3/4 lg:h-[520px]"/>
    <h2 className="p-2 font-Tangerine text-center text-4xl rounded">{category.banner_title}</h2>
    <div className="flex flex-col lg:grid lg:grid-cols-3 font-Manjari text-center text-bland-shadow">
      <div className="lg:col-start-2 place-self-center m-2 p-2 w-[95%] h-fit bg-blando-300 truncate border-2 border-dashed border-bland-shadow">
        <h3>{category.banner_author || ""}</h3>
        <h4>{category.banner_source || ""}</h4>
        <h5>{category.banner_license || ""}</h5>
        <a href={category.banner_license_url || ""} className="text-blue-400">{category.banner_license_url || ""}</a>
        <em>{category.banner_extra_data || ""}</em>
      </div>
      <div className="lg:col-start-3 place-self-center lg:justify-self-end grid grid-cols-[1fr_2fr] gap-2 m-2 p-2 w-[95%] h-fit bg-blando-300 border-2 border-dashed border-bland-shadow">
        <img src={category.picture} alt={`${category.picture_title} reference picture`} className="justify-self-end self-center size-28 rounded-md" />
        <div className="justify-self-start w-full truncate">
          <h2>{category.picture_title}</h2>
          <h3>{category.picture_author || ""}</h3>
          <h4>{category.picture_source || ""}</h4>
          <h5>{category.picture_license || ""}</h5>
          <a href={category.picture_license_url || ""} className="block text-blue-400">{category.banner_license_url || ""}</a>
          <em className="block">{category.picture_extra_data || ""}</em>
        </div>
        
      </div>
    </div>
    <h1 className="bg-blando-300 font-Tangerine text-bland-shadow text-center text-5xl rounded">{category.name}</h1>
    <div className="flex flex-col bg-bland wrap">
      <div className="self-center sm:self-end m-2 p-2 font-Manjari font-semibold text-sm md:text-base [&_div]:flex [&_div]:gap-10 ">
        <FilterStatus filtersId={filtersId} toggle={toggleStatus} />
        <FilterLanguage filtersId={filtersId} toggle={toggleLanguage} />
      </div>
      <PaginatedItems items={filteredBooks} source="categories"/>
    </div>
    
  </section>
};

export const CategoriesList = ({ genres, themes, formats }) => {
  const { t } = useTranslation();

  return <ul className="flex flex-col">
    <li className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-evenly gap-10 sm:gap-5 xs:mx-2 sm:mx-5 my-10">
      <div className="self-center size-fit bg-blando-300">
        <h1 className="p-5 m-2 font-Ballet text-5xl text-bland-shadow border-2 border-dashed border-bland-shadow shadow">{t("formats")}</h1>
      </div>
        { formats?.map((f) => (
          <CategoryBanner 
            key={f.id} 
            banner={f.banner} 
            name={f.name} 
            description={f.description} 
            slug={f.slug}
            />
        ))}
    </li>
    <li className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-evenly gap-10 sm:gap-5 xs:mx-2 sm:mx-10 my-10">
      <div className="self-center size-fit bg-blando-300">
        <h1 className="p-5 m-2 font-Ballet text-5xl text-bland-shadow border-2 border-dashed border-bland-shadow shadow">{t("genres")}</h1>
      </div>
        { genres?.map((g) => (
          <CategoryBanner 
            key={g.id} 
            banner={g.banner} 
            name={g.name} 
            description={g.description} 
            slug={g.slug}
          />
        ))}
    </li>
    <li className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-evenly gap-10 sm:gap-5 xs:mx-2 sm:mx-10 my-10">
      <div className="self-center size-fit bg-blando-300">
        <h1 className="p-5 m-2 font-Ballet text-5xl text-bland-shadow border-2 border-dashed border-bland-shadow shadow">{t("themes")}</h1>
      </div>
        { themes.map((t) => (
          <CategoryBanner 
            key={t.id} 
            banner={t.banner} 
            name={t.name} 
            description={t.description} 
            slug={t.slug}
          />
        ))}
    </li>
  </ul>
};

CategoryComponent.propTypes = {
  category: PropTypes.object.isRequired,
  data: PropTypes.array,
  onChangeStatus: PropTypes.func,
  onChangeLanguage: PropTypes.func
};

CategoriesList.propTypes = {
  genres: PropTypes.array.isRequired,
  themes: PropTypes.array.isRequired,
  formats: PropTypes.array.isRequired
};
