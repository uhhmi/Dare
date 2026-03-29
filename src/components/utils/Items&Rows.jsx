import { Link } from "react-router-dom";
import { useState, memo, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";

import { CollectIcon } from "./icons/UIcons.jsx";

import axiosInstance from "../../services/axios/axios.js";

import useAuth from "../../hooks/useAuth.js"
import useMessage from "../../hooks/ui/useMessages.js";

import PropTypes from "prop-types";

export const SimpleBook = memo(({ book }) => {
  return <li className="p-2 w-40 h-64 bg-blando-300 
    font-Manjari text-center lg:text-left rounded-md 
    hover:scale-105 transition-transform duration-300 ease-in-out"
  >
    <div className="flex flex-col gap-2">
      <img 
        src={book.cover} 
        alt={`Book cover for ${book.title}`} 
        className="self-center size-36 object-fill"
        loading="lazy"
        decoding="async"
      />
      <div className="flex flex-col">
        <h3 className="font-Funnel text-xs md:text-base text-bland-shadow leading-5 line-clamp-2 ">{book.title}</h3>
        <div className="m-2 font-semibold text-xs md:text-sm text-bland-shadow/70">
          <span className="block truncate">{book.author}</span>
          <em className="block truncate">{book.release}</em>
        </div>
      </div>
    </div>
  </li>
});

export const RecordBook = ({ book, onSelect, selected, recording }) => {
  const handleClick = () => {
    if (!recording && onSelect) {
      onSelect();
    }
  };

  return  <li 
    onClick={handleClick}
    className={`flex-1 p-2 min-w-36 max-w-44 max-h-64 bg-blando-300 font-Manjari text-center md:text-left rounded-md 
      ${selected && "scale-105 bg-morpho-100 dark:bg-emerald-600"} 
      ${!recording ? "hover:bg-morpho-100 dark:hover:bg-emerald-600 hover:cursor-pointer" : ""} transition-colors duration-300 ease-in-out base_border`}
    aria-disabled={recording}
    aria-selected={selected}
  >
    <div className="flex flex-col gap-2 ">
      <img 
        src={book.cover}
        alt={`Book cover for ${book.title}`} 
        className="self-center size-36 object-fill"
        loading="lazy"
        decoding="async"
      />
      <div className="flex flex-col">
        <h3 className="font-Funnel text-xs md:text-base text-bland-shadow leading-5 line-clamp-2 ">{book.title}</h3>
        <div className="m-2 font-semibold text-xs md:text-sm text-bland-shadow/70">
          <span className="block line-clamp-2">{book.author}</span>
          <em className="block truncate">{book.release}</em>
        </div>
      </div>
    </div>
  </li>
};

export const CollectBook = ({ book, isCollected, onToggleCollect }) => {
  const [ isLoading, setIsLoading ] = useState(false);
  const { t } = useTranslation();

  const { isAuthenticated } = useAuth();
  const { showMessage } = useMessage();

  const toggleCollect = async () => {

    const controller = new AbortController();
    setIsLoading(true);

    try {

      if (!isCollected) {
        const res = await axiosInstance.post(
          "/book/collect/",
          { book_id: book.id },
          { signal: controller.signal }
        );
        if (res.status === 201) onToggleCollect(book.id);

      } else {
        const res = await axiosInstance.delete(
          `/book/collect/${book.id}/delete/`,
          { signal: controller.signal }
        );
        if (res.status === 204) onToggleCollect(book.id);
      }

    } catch (err) {

      if (!axios.isCancel(err)) {
        let error;
        switch (err.status) {
          case 401: error = t("ERR_401"); break;
          case 403: error = t("ERR_403"); break;
          case 404: error = t("ERR_404"); break;
          case 429: error = t("ERR_429"); break;
          default: error = t("ERR_DEFAULT");
        }
        showMessage({ type: "warning", message: error});
      }

    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    };

    return () => controller.abort();
  };

  return <li className="md:relative flex flex-col gap-1 p-1 w-40 max-h-[360px] 
    bg-blando-300 text-center md:text-left rounded base_border"
  >
    <Link to={`/book/${book.slug}`}>
      <img 
        src={book.cover} 
        alt={`Cover of ${book.title}`} 
        className="self-center w-full h-48 object-fit"
        loading="lazy"
        decoding="async"
      />

      <h3 className="pt-1 font-Funnel text-bland-shadow leading-5 line-clamp-2 hover:scale-105 transition-transform duration-300 ease-in-out">
        {book.title}
      </h3>
    </Link>
    
    <div className="m-1 p-2 font-Manjari font-semibold text-sm text-bland-shadow/70">
      <Link 
        to={`/author/${book.author.slug}`} 
        className="line-clamp-2 underline underline-offset-2 hover:scale-105 transition-transform duration-300 ease-in-out"
      >
        {book.author.author}
      </Link>
      <em className="block truncate">{book.release}</em>
    </div>

    <button
      onClick={toggleCollect}
      disabled={isLoading}
      aria-label={isCollected ? "Remove from collection" : "Add to collection"}
      className="self-end mt-auto md:absolute md:bottom-0 md:right-0 md:p-2
        md:hover:cursor-pointer md:hover:scale-105 transition-transform duration-300 ease-in-out"
    >
      {
        isAuthenticated 
          ? <CollectIcon isCollected={isCollected} loading={isLoading}/>
          : ""
      }
      
    </button>
  </li>
};

export const GenreItem = ({ picture, name, slug }) => {
  return <Link 
    to={`/genre/${slug}`} 
    className="relative shrink-0 p-2 size-fit hover:bg-bland-shadow/10 hover:scale-105 transition-all duration-300 ease-in-out rounded"
  >
    <img src={picture} alt={`${name}`} className="size-40 rounded-md" loading="lazy" decoding="async" />
    <h4 className="absolute bottom-2 p-2 w-[92%] bg-blando-300 font-bold font-Manjari text-center text-bland-shadow/80 shadow-lg rounded rounded-tl-3xl">{name}</h4>
  </Link>  
};

export const GenreBanner = ({ banner, name, description, slug }) => {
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
    to={`/genre/${slug}`}
    className="relative w-full lg:w-md xl:w-xl max-h-96 group"
    ref={bannerGroup}
  >
    <img 
      src={banner}
      alt={`Banner for ${name}`} 
      className={`w-full h-60 rounded transition-transform duration-300 ease-in-out ${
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
      <h2 className="p-1 font-Funnel text-xl text-bland-shadow">
        {name}
      </h2>
      <p className="font-Manjari text-sm text-bland-shadow/60">
        {description}  
      </p>
    </div>
  </Link>
};

export const Genre = ({ genre, genresId, handler, selectedGenres, disabled }) => {
  
  return <li>
    <input
      disabled={disabled}
      type="checkbox"
      hidden
      value={genre.slug}
      checked={selectedGenres.includes(genre.slug)}
      id={`${genresId}-${genre.id}-${genre.name}`}
      className="peer"
      onChange={handler}
    /> 
    <label
    htmlFor={`${genresId}-${genre.id}-${genre.name}`}
    className={`block size-full my-2 p-4
      bg-bland-shadow/15 font-Manjari font-semibold text-bland-shadow/80 rounded-md
      hover:bg-morpho-100 dark:hover:dark:bg-emerald-600 hover:cursor-pointer
      peer-checked:bg-morpho-100 peer-checked:dark:bg-emerald-600 transition-colors duration-300 ease-in-out`}
    >
      {genre.name}
    </label>
  </li>
};

// export const Author = ({ author }) => {
//   return <li className="max-w-60 h-fit m-2 rounded-md shadow shadow-neutral-500">
//     <Link to={`/author/${author.slug}`} className="flex p-2 gap-5 rounded-md hover:bg-bland-shadow/15">
//       <img src={author.picture} alt={`author picture ${author.author}`} className="h-12 w-10"/>
//       <h3 className="size-full mx-2 font-Funnel">{author.author}</h3>
//     </Link>
//   </li>
// };

export const DataRow = ({ headData, data, slug }) => {
  return <tr>
    <th className="w-1/12 p-4 font-Tangerine text-2xl lg:text-3xl border-r border-b border-neutral-300">{headData}</th>
    <td className="px-4 font-Manjari font-semibold text-sm md:text-md border-b border-neutral-300">
      { slug
          ? <Link to={`/author/${slug}`} className="text-blue-400 hover:text-blue-600">{data}</Link>
          : data
      }
    </td>
  </tr>
};

export const GenreDataRow = ({ headData, main_genre, data }) => {
  
  return <tr>
    <th className="w-1/12 p-4 font-Tangerine text-2xl lg:text-3xl border-r border-b border-neutral-300">
      {headData}
    </th>
    <td className="px-5 font-Manjari font-semibold whitespace-nowrap border-b border-neutral-300 overflow-x-auto">
      <div className="flex flex-wrap gap-2 py-2">
        { !main_genre ? "" : <Link to={`/genre/${main_genre.slug}`} className="text-blue-400 hover:text-blue-600">{main_genre.name}</Link>}
        {data.map((i) => (
          <Link
            key={i.id}
            to={`/genre/${i.slug}`}
            className="text-blue-400 hover:text-blue-600"
          >
            {i.name}
          </Link> 
        ))}
      </div>
    </td>
  </tr>
};


SimpleBook.propTypes = {
  book: PropTypes.object.isRequired,
};

RecordBook.propTypes = {
  book: PropTypes.object.isRequired,
  onSelect: PropTypes.func.isRequired,
  selected: PropTypes.bool, 
  recording: PropTypes.bool
};

CollectBook.propTypes = {
  book: PropTypes.object.isRequired, 
  isCollected: PropTypes.bool.isRequired, 
  onToggleCollect: PropTypes.func.isRequired
};

GenreItem.propTypes = {
  picture: PropTypes.string,
  name: PropTypes.string,
  slug: PropTypes.string
};

GenreBanner.propTypes = {
  banner: PropTypes.string,
  name: PropTypes.string,
  description: PropTypes.string,
  slug: PropTypes.string
};

Genre.propTypes = {
  genre: PropTypes.object.isRequired,
  genresId: PropTypes.string.isRequired,
  handler: PropTypes.func.isRequired,
  selectedGenres: PropTypes.array,
  disabled: PropTypes.bool
};

// Author.propTypes = {
//   author: PropTypes.object,
// };

DataRow.propTypes = {
  headData: PropTypes.string,
  data: PropTypes.string,
  slug: PropTypes.string
};

GenreDataRow.propTypes = {
  headData: PropTypes.string,
  data: PropTypes.array,
};