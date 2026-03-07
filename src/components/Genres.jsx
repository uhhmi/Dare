import { useId } from "react";

import { GenreBanner } from "./utils/Items&Rows.jsx";
import { FilterLanguage, FilterStatus } from "./utils/Inputs.jsx";
import PaginatedItems from "./pagination/PaginatedItems.jsx";

import PropTypes from "prop-types";

export const GenreComponent = ({ genre, data, onChangeStatus, onChangeLanguage }) => {
  const filtersId = useId();

  if (!genre || !data) return null;
  return <section className="flex flex-col gap-4 bg-bland">
    <img src={`${genre.banner}`} alt={`${genre.name} reference picture`} className="xl:mx-auto xl:w-3/4 xl:h-[520px]"/>
    <div className="mx-auto font-Manjari text-center text-bland-shadow">
      <h2 className="p-2 font-Tangerine text-4xl rounded">{genre.banner_title}</h2>
      <div className="m-2 p-2 bg-blando-300 border-2 border-dashed border-bland-shadow">
        <h3>{genre.banner_author || ""}</h3>
        <h4>{genre.banner_source || ""}</h4>
        <h5>{genre.banner_license || ""}</h5>
        <a href={genre.banner_license_url || ""} className="text-blue-400">{genre.banner_license_url || ""}</a>
        <em>{genre.banner_extra_data || ""}</em>
      </div>
    </div>
    <h1 className="bg-blando-300 font-Tangerine text-bland-shadow text-center text-5xl rounded">{genre.name}</h1>
    <div className="flex flex-col bg-bland wrap">
      <div className="self-center sm:self-end m-2 p-2 font-Manjari font-semibold text-sm md:text-base [&_div]:flex [&_div]:gap-10 ">
        <FilterStatus filtersId={filtersId} onChange={onChangeStatus} />
        <FilterLanguage filtersId={filtersId} onChange={onChangeLanguage} />
      </div>
      <PaginatedItems items={data} source="genres"/>
    </div>
    
  </section>
};

export const GenresList = ({ genres }) => {
  return <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-evenly gap-15 my-10">
    { genres.map( (genre) => (
        <GenreBanner key={genre.id} banner={genre.banner} name={genre.name} slug={genre.slug} />
    ))
    }
  </ul>
};

GenreComponent.propTypes = {
  genre: PropTypes.object.isRequired,
  data: PropTypes.array,
  onChangeStatus: PropTypes.func,
  onChangeLanguage: PropTypes.func
};

GenresList.propTypes = {
  genres: PropTypes.array
};
