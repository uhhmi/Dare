import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { BookCard, AuthorCard, CategoryCard } from "./SearchCards.jsx";
import { SearchIcon } from "../icons/UIcons.jsx";

import useSearch from "../../../hooks/useSearch.js";

import PropTypes from "prop-types";

function List ({ items }) {
  const { t, i18n } = useTranslation();

  const isEmpty = !items || items.length === 0;
  const isSpanish = i18n.language.startsWith("es");
  
  return <ul 
    className="overflow-auto min-w-[90vw] md:min-w-lg max-h-[450px] m-2 p-2
      font-Funnel bg-blando-300 rounded-lg">

      { isEmpty
          ? <li className="m-2 text-neutral-500">{t("searchNoResults")}</li>
          : items.map((item) => {

            const key = `${item.type}-${item.id}`

            switch (item.type) {
              case "book":
                return (
                  <BookCard 
                    key={key}
                    title={item.title}
                    author={item.author}
                    cover={item.cover}
                    slug={item.slug}
                    release_date={item.release_date}
                  />
                );
              case "author":
                return (
                  <AuthorCard 
                    key={key} 
                    name={item.name}
                    nationality={item.nationality}
                    birth_date={item.birth_date}
                    death_date={item.death_date}
                    picture={item.picture}
                    slug={item.slug} 
                  />
                );
              case "genre":
                return (
                  <CategoryCard 
                    key={key} 
                    name={isSpanish ? item.name_es : item.name}
                    description={item.description}
                    picture={item.picture}
                    slug={item.slug} 
                  />
                );
              default:
                return null;
            }
          })
        }
  </ul>
};

export const Search = ({ onSubmit, withSubmit = false, onChange, disabled } = {}) => {
  const { t } = useTranslation();

  return <form onSubmit={onSubmit} className="flex flex-row-reverse items-center">
    <input
      disabled={disabled}
      id="search"
      type="text" 
      name="search_bar"
      placeholder={t("searchInput")} 
      className="focus:outline-none w-full m-2 p-2
      focus:bg-blando-100 font-Montserrat text-bland-shadow indent-2 tracking-tighter
      rounded-md base_border"
      onChange={onChange}
    />
 
  { withSubmit === true &&
    <button type="submit" className="p-1 border border-neutral-700 rounded-full opacity-85 hover:cursor-pointer hover:opacity-100 hover:bg-bland-shadow/10">
      <SearchIcon/>
    </button>
  }
  </form>
};

export const SearchBar = ({ className, isOpen = true, isOnline = true} = {}) => {
  const { t } = useTranslation(); 

  const [ isSearchOn, setSearchOn ] = useState(false);
  const [ renderList, setRenderList ] = useState(false);
  const [ search, updateSearch ] = useState("");
  
  const { items, searchItems, searchDebouncedItems } = useSearch(); // apply loading later

  const classNameMixin = `absolute size-fit ${className || ""}`.trim();

  useEffect(() => {
    if (isSearchOn && search.length > 0) {
      setRenderList(true);
    } else {
      const timeoutId = setTimeout(() => {
        setRenderList(false);
      }, 200);
      return () => clearTimeout(timeoutId);
    }
  }, [isSearchOn, search.length])

  const handleFocus = () => {
    setSearchOn(true);
  };

  const handleBlur = () => {
    setSearchOn(false);
  };

  const handleChange = (e) => {
    const data = e.target.value; // data == search, comaptibility concern
    updateSearch(data)
    if (!isOnline) return;
    if (!search?.trim()) return;
    searchDebouncedItems({ search: data })
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isOnline) return;
    if (!search?.trim()) return;
    searchItems({ search: search });
  };

  return<form 
    method="GET" 
    onSubmit={handleSubmit} 
    className="relative z-50 m-2 p-2 flex items-center"
  >
    <button disabled={!isOpen || !isOnline} type="submit" className="p-2 hover:cursor-pointer">
      <SearchIcon/>
    </button>
    <input
      id="search"
      disabled={!isOpen || !isOnline}
      type="text"
      name="search_bar"
      placeholder={t("searchInput")} 
      className="outline-none w-full p-2 ml-2 font-Funnel text-lg text-bland-shadow indent-2
      rounded-lg base_border"
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
    <div className={classNameMixin}>
    { renderList && <List items={items}/>}
  </div>
  </form>
};

Search.propTypes = {
  onSubmit: PropTypes.func,
  withSubmit: PropTypes.bool,
  onChange: PropTypes.func,
  disabled: PropTypes.bool
};

SearchBar.propTypes = {
  className: PropTypes.string,
  isOpen: PropTypes.bool,
  isOnline: PropTypes.bool
};

List.propTypes = {
  items: PropTypes.array,
};
