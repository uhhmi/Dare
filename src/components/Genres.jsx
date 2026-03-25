import { useId } from "react";

import { GenreBanner } from "./utils/Items&Rows.jsx";
import { FilterLanguage, FilterStatus } from "./utils/Inputs.jsx";
import PaginatedItems from "./pagination/PaginatedItems.jsx";

import PropTypes from "prop-types";

export const GenreComponent = ({ genre, data, onChangeStatus, onChangeLanguage }) => {
  const filtersId = useId();

  if (!genre || !data) return null;
  return <section className="flex flex-col gap-4 bg-bland">
    <img src={genre.banner} alt={`${genre.name} reference picture`} className="xl:mx-auto xl:w-3/4 xl:h-[520px]"/>
    <h2 className="p-2 font-Tangerine text-center text-4xl rounded">{genre.banner_title}</h2>
    <div className="flex flex-col lg:grid lg:grid-cols-3 font-Manjari text-center text-bland-shadow">
      <div className="lg:col-start-2 place-self-center m-2 p-2 w-[95%] h-fit bg-blando-300 truncate border-2 border-dashed border-bland-shadow">
        <h3>{genre.banner_author || ""}</h3>
        <h4>{genre.banner_source || ""}</h4>
        <h5>{genre.banner_license || ""}</h5>
        <a href={genre.banner_license_url || ""} className="text-blue-400">{genre.banner_license_url || ""}</a>
        <em>{genre.banner_extra_data || ""}</em>
      </div>
      <div className="lg:col-start-3 place-self-center lg:justify-self-end grid grid-cols-[1fr_2fr] gap-2 m-2 p-2 w-[95%] h-fit bg-blando-300 border-2 border-dashed border-bland-shadow">
        <img src={genre.picture} alt={`${genre.picture_title} reference picture`} className="justify-self-end self-center size-28 rounded-md" />
        <div className="justify-self-start w-full truncate">
          <h2>{genre.picture_title}</h2>
          <h3>{genre.picture_author || ""}</h3>
          <h4>{genre.picture_source || ""}</h4>
          <h5>{genre.picture_license || ""}</h5>
          <a href={genre.picture_license_url || ""} className="block text-blue-400">{genre.banner_license_url || ""}</a>
          <em className="block">{genre.picture_extra_data || ""}</em>
        </div>
        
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
        <GenreBanner key={genre.id} banner={genre.banner} name={genre.name} description={genre.description} slug={genre.slug} />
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
