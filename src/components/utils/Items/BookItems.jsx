import { Link } from "react-router-dom";
import { useState, memo } from "react";
import { useTranslation } from "react-i18next";

import axios from "axios";

import { CollectIcon } from "../icons/UIcons.jsx";

import axiosInstance from "../../../services/axios/axios.js";

import useAuth from "../../../hooks/useAuth.js";
import useMessage from "../../../hooks/ui/useMessages.js";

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
          <span className="block truncate">{book.author.name}</span>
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

  return <li className="md:relative flex flex-col gap-1 p-2 w-44 max-h-[360px] 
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
        {book.author.name}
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
