import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

import PropTypes from "prop-types";

export const GenreItem = ({ picture, name, slug }) => {
  return <Link 
    to={`/category/${slug}`} 
    className="relative shrink-0 p-2 size-fit hover:bg-bland-shadow/10 hover:scale-105 transition-all duration-300 ease-in-out rounded"
  >
    <img src={picture} alt={`${name}`} className="size-40 rounded-md" loading="lazy" decoding="async" />
    <h4 className="absolute bottom-2 p-2 w-[92%] bg-blando-300 font-bold font-Manjari text-center text-bland-shadow/80 shadow-lg rounded rounded-tl-3xl">{name}</h4>
  </Link>  
};

export const Genre = ({ genre, categoryId, handler, selectedGenres, disabled }) => {

  return <li>
    <input
      disabled={disabled}
      type="checkbox"
      hidden
      value={genre.slug} // Value is used for testing purposes, not for logic !!
      checked={selectedGenres.includes(genre.slug)}
      id={`${categoryId}-${genre.id}-${genre.name}`}
      className="peer"
      onChange={() => handler(genre.slug)}
    /> 
    <label
    htmlFor={`${categoryId}-${genre.id}-${genre.name}`}
    className={`block size-full my-2 p-4
      bg-bland-shadow/15 font-Manjari font-semibold text-bland-shadow/80 rounded-md
      hover:bg-morpho-100 dark:hover:dark:bg-emerald-600 hover:cursor-pointer
      peer-checked:bg-morpho-100 peer-checked:dark:bg-emerald-600 transition-colors duration-300 ease-in-out`}
    >
      {genre.name}
    </label>
  </li>
};

export const CategoryBanner = ({ banner, name, description, slug }) => {
  const bannerGroup = useRef(null);
  const [isTouched, setIsTouched] = useState(false);

  useEffect(() => {
    const element = bannerGroup.current;
    if (!element) return;

    const handleTouchStart = () => {
      setIsTouched(true);
    };

    const handleTouchEnd = () => {
      setIsTouched(false);
    };

    element.addEventListener('touchstart', handleTouchStart);
    element.addEventListener('touchend', handleTouchEnd);
    element.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
      element.removeEventListener('touchcancel', handleTouchEnd);
    };

  }, []);

  return <Link 
    to={`/category/${slug}`}
    className="relative w-full sm:w-md xl:w-xl max-h-96 group"
    ref={bannerGroup}
  >
    <img 
      src={banner}
      alt={`Banner for ${name}`} 
      className={`w-full h-60 xs:h-72 rounded transition-transform duration-300 ease-in-out ${
        isTouched ? 'grayscale-0' : "grayscale-[30%] hover:grayscale-0"
      }`}
      loading="lazy"
      decoding="async"
    />
    <div className={`absolute m-1 p-2 bg-blando-300 w-[95%] rounded shadow-md 
      -translate-y-20 transition-transform duration-300 ease-in-out group-hover:scale-105 ${
        isTouched && 'scale-105'
      }`}
    >
      <h2 className="p-1 font-Funnel text-xl text-bland-shadow truncate">
        {name}
      </h2>
      <p className="font-Manjari text-sm text-bland-shadow/60 line-clamp-3">
        {description}  
      </p>
    </div>
  </Link>
};

GenreItem.propTypes = {
  picture: PropTypes.string,
  name: PropTypes.string,
  slug: PropTypes.string
};

Genre.propTypes = {
  genre: PropTypes.object.isRequired,
  categoryId: PropTypes.string.isRequired,
  handler: PropTypes.func.isRequired,
  selectedGenres: PropTypes.array,
  disabled: PropTypes.bool
};

CategoryBanner.propTypes = {
  banner: PropTypes.string,
  name: PropTypes.string,
  description: PropTypes.string,
  slug: PropTypes.string
};
