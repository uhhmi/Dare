import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { SearchIcon } from "./icons/UIcons.jsx";

import useItems from "../../hooks/useItems.js";

import PropTypes from "prop-types";

function List ({ items }) {
  const { t } = useTranslation();
  const isEmpty = !items || Object.values(items).every(arr => arr.length === 0);
  
  return <ul 
    className="overflow-auto min-w-[90vw] md:min-w-lg max-h-[450px] m-2 p-2
      font-Funnel bg-blando-300 rounded-lg">

      { isEmpty
      
          ? <li className="m-2 text-neutral-500">{t("searchNoResults")}</li>
          
          : Object.entries(items)?.map(([key, value = []]) => (
              <li key={key}>
                <h3 className="p-4 m-2 font-Tangerine font-bold text-start text-5xl indent-5 underline decoration-1">{key}</h3>
                <ul>
                  { value?.map(i => (
                      <li key={i.id}>
                        <Link to={`/${key.slice(0, -1)}/${i.slug}`} className="flex gap-2 m-2 p-2 rounded-md hover:bg-bland-shadow/10">
                          <img src={i.picture || i.cover} alt={`Image for ${i.title || i.name || "Image"}`} className="size-14 rounded"/>
                          <div className="flex flex-col items-start">
                            <h4>{i.title || i.name}</h4>
                            { key === "authors" && <em>{`${i.birth_date} - ${i.death_date}`}</em>}
                            { key === "books" && <em className="text-neutral-500">{i.author.name}</em>}
                          </div>
                        </Link>
                      </li>
                    ))
                  }
                </ul>
              </li>
          ))                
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
  
  const { rawItems, searchItems, searchDebouncedItems } = useItems();
  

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
    const data = e.target.value;
    updateSearch(data)
    if (!isOnline) return;
    if (!search?.trim()) return;
    searchDebouncedItems({ search: data, mode: "flat" })
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isOnline) return;
    if (!search?.trim()) return;
    searchItems({ search: search, mode: "flat" });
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
    { renderList && <List items={rawItems}/>}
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
