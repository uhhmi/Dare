import { useState, useEffect, useCallback, useId } from "react";
import { useTranslation } from "react-i18next";

import { FilterLanguage, FilterStatus } from "../components/utils/Inputs.jsx";
import { Search } from "../components/utils/search/Search.jsx";
import { Genre } from "../components/utils/Items/CategoryItems.jsx";
import { ArrowIcon } from "../components/utils/icons/UIcons.jsx";
import PaginatedBooks from "../components/pagination/PaginatedBooks.jsx";

import useBooks from "../hooks/books/useBooks.js";
import useCategories from "../hooks/Categories/useCategories.js";
import useFilters from "../hooks/books/useFilters.js";

function Collect () {
  const { t } = useTranslation();
 
  const [ isDesktop, setIsDesktop ] = useState(window.innerWidth >= 1024);
  const [ hideGenres, setHideGenres ] = useState(false);

  const { books, searchBooks } = useBooks();
  const { filteredBooks, selectedGenres, toggleStatus, toggleLanguage, toggleGenre } = useFilters({ books });

  const { genres, setGenreSearch } = useCategories({ selectedGenres });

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

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    searchBooks({ search });
  }, [search, searchBooks]);

  return <div className="lg:h-[90vh] bg-bland shadow"> 
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-2 p-2 md:h-full wrap">
        <section className="my-2 py-2 lg:flex-1">
          <div className="p-2 m-2 font-Monserrat rounded base_border">
            <Search withSubmit={true} onChange={(e) => updateSearch(e.target.value)} onSubmit={handleSearch} />
            <div className="font-Manjari font-semibold text-sm md:text-base">
              <FilterStatus filtersId={filtersId} toggle={toggleStatus} />
              <FilterLanguage filtersId={filtersId} toggle={toggleLanguage} />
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
                  handler={toggleGenre} 
                  selectedGenres={selectedGenres} />
              ))}
            </ul> 
          </div>
        </section>
        
        <PaginatedBooks books={filteredBooks} source="collect" />
      </div> 
  </div>
};

export default Collect;
