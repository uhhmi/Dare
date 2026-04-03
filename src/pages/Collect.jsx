import { useState, useEffect, useCallback, useId } from "react";
import { useTranslation } from "react-i18next";

import { FilterLanguage, FilterStatus } from "../components/utils/Inputs.jsx";
import { Search } from "../components/utils/Search.jsx";
import { Genre } from "../components/utils/Items/CategoryItems.jsx";
import { ArrowIcon } from "../components/utils/icons/UIcons.jsx";
import PaginatedItems from "../components/pagination/PaginatedItems.jsx";

import useItems from "../hooks/useItems.js";
import useCategories from "../hooks/Categories/useCategories.js";

function Collect () {
  const { t } = useTranslation();
 
  const [ isDesktop, setIsDesktop ] = useState(window.innerWidth >= 1024);
  const [ hideGenres, setHideGenres ] = useState(false);

  const [ selectedGenres, setSelectedGenres ] = useState([]);

  const { genres, setGenreSearch } = useCategories({ selectedGenres });
  const { items, searchItems, setFilterStatus, setLanguage } = useItems({ selectedGenres });

  const [ search , updateSearch ] = useState("");

  const filtersId = useId();
  const genresId = useId();

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
      // Optional: Auto-show genres when resizing to desktop
      if (window.innerWidth >= 1024 && hideGenres) {
        setHideGenres(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hideGenres]);

  const handleSelectedGenres = (e) => {
    const data = e.target.value;
    if (selectedGenres.includes(data)) {
      setSelectedGenres(prevState => {
        return prevState.filter( i => i !== data);
      });   
    }
    else if (selectedGenres.length === 3) {
      setSelectedGenres(prevState => {
        return [data, ...prevState.slice(0, 2)];
      });
    }
    else 
    setSelectedGenres(prevState => {
      return [data, ...prevState];
    });
  };

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    searchItems({ search, mode: "detail" });
  }, [search, searchItems]);

  return <div className="lg:h-[90vh] bg-bland shadow"> 
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-2 p-2 md:h-full wrap">
        <section className="my-2 py-2 lg:flex-1">
          <div className="p-2 m-2 font-Monserrat rounded base_border">
            <Search withSubmit={true} onChange={(e) => updateSearch(e.target.value)} onSubmit={handleSearch} />
            <div className="font-Manjari font-semibold text-sm md:text-base">
              <FilterStatus filtersId={filtersId} onChange={(e) => setFilterStatus(e.target.value)} />
              <FilterLanguage filtersId={filtersId} onChange={(e) => setLanguage(e.target.value)} />
            </div>
          </div>
          
          <div className={`relative overflow-hidden m-2 p-2 ${ hideGenres ? "h-36" :"h-[420px] rounded shadow"} transition-[height] duration-500`}>
           
            <div className={`absolute inset-0 h-full bg-gradient-to-t
              from-bland from-50% via-bland/80 via-60% to-transparent to-80%
              pointer-events-none ${hideGenres ? "opacity-100" : "opacity-0"} 
              transition-opacity duration-700`} 
            />
           
            <div>
              <h2 className="m-2 font-Tangerine text-bland-shadow text-4xl">
                {t("genres")}               
                { isDesktop ? null 
                  : (
                    <span 
                      className={`float-right scale-75 ${!hideGenres ? "" : "rotate-180"} transition-transform cursor-pointer`} 
                      onClick={() => setHideGenres(prevState => !prevState)}
                    >
                      <ArrowIcon />
                    </span>
                  )
                }
              </h2>
              <Search disabled={hideGenres} onChange={(e) => setGenreSearch(e.target.value)}/>
            </div>

            <ul className={`overflow-y-auto p-2 ${ hideGenres ? "h-1/12" : "h-4/6"} transition-[height] duration-500`}>
              {genres?.map((g) => (
                <Genre 
                  key={g.id} 
                  disabled={hideGenres} 
                  genre={g} 
                  genresId={genresId} 
                  handler={handleSelectedGenres} 
                  selectedGenres={selectedGenres} />
              ))}
            </ul> 
          </div>
        </section>
        
        <PaginatedItems items={items} source="collect" />
      </div> 
  </div>
};

export default Collect;
