import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { SearchIcon } from "./icons/UIcons.jsx";

import useItems from "../../hooks/useItems.js";

import PropTypes from "prop-types";

function List ({ items }) {
  return <ul 
    className="overflow-auto min-w-[90vw] md:min-w-lg max-h-[450px] m-2 p-2 
      font-Funnel bg-blando-300 rounded-lg asd-bordering">

      { items === null || items.length === 0 ? (
        <li className="m-2 text-neutral-500">No results found</li>
        ) : (
          items.map(item => (
            <li key={item.id}>
              <Link to={`/book/${item.slug}`} className="flex gap-2 m-2 p-2 rounded-md hover:bg-bland-shadow/10">
                <img src={item.cover} alt={`cover image for ${item.title}`} className="h-12 w-10"/>
                <div className="flex flex-col items-start">
                  <h4>{item.title}</h4>
                  <em className="text-neutral-500">{item.author.author}</em>
                </div>
              </Link>
            </li>
          ))
        )                 
      }
  </ul>
};

export const SimpleSearch = ({ withSubmit = false, onChange, onSubmit, disabled } = {}) => {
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

export const SearchBar = ({ className, isOpen = true} = {}) => {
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
    searchDebouncedItems({search:data})
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchItems({search: search});
  };

  return<form 
    method="GET" 
    onSubmit={handleSubmit} 
    className="relative m-2 p-2 flex items-center"
  >
    <button disabled={!isOpen} type="submit" className="p-2 hover:cursor-pointer">
      <SearchIcon/>
    </button>
    <input
      id="search"
      disabled={!isOpen}
      type="text"
      name="search_bar"
      placeholder={t("searchInput")} 
      className="outline-none w-full p-2 ml-2 text-bland-shadow indent-2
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

SimpleSearch.propTypes = {
  withSubmit: PropTypes.bool,
  onChange: PropTypes.func,
  onSubmit: PropTypes.func
};

SearchBar.propTypes = {
  className: PropTypes.string,
};

List.propTypes = {
  items: PropTypes.array,
};
