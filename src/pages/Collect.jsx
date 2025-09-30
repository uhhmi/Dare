import { useState, useEffect, useCallback, useId } from "react";
import { useTranslation } from "react-i18next";
import { FilterLanguage, FilterStatus } from "../components/utils/Inputs.jsx";
import { SimpleSearch } from "../components/utils/Search.jsx";
import { Category } from "../components/utils/Items&Rows.jsx";
import { ArrowIcon } from "../components/utils/icons/UIcons.jsx";
import PaginatedItems from "../components/pagination/PaginatedItems.jsx";
import useItems from "../hooks/useItems.js";
import useCats from "../hooks/useCats.js";

// import useCats from "../hooks/useCats.js";
// import getCats from "../services/axios/getCats.js";

function Collect () {
  const { t } = useTranslation();
 
  const [ isDesktop, setIsDesktop ] = useState(window.innerWidth >= 1024);
  const [ hideCats, setHideCats ] = useState(false);

  const [ selectedCats, setSelectedCats ] = useState([]);

  const { cats, setCatSearch } = useCats({ selectedCats, many: true });
  const { items, searchItems, setFilterStatus, setLanguage } = useItems({ selectedCats });

  const [ search , updateSearch ] = useState("");

  const filtersId = useId()
  const catsId = useId()

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
      // Optional: Auto-show categories when resizing to desktop
      if (window.innerWidth >= 1024 && hideCats) {
        setHideCats(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hideCats]);

  const handleSelectedCats = (e) => {
    console.log(selectedCats) // remove
    const data = e.target.value;
    if (selectedCats.includes(data)) {
      setSelectedCats(prevState => {
        return prevState.filter( i => i !== data);
      });   
    }
    else if (selectedCats.length === 3) {
      setSelectedCats(prevState => {
        return [data, ...prevState.slice(0, 2)];
      });
    }
    else 
    setSelectedCats(prevState => {
      return [data, ...prevState];
    });
  };

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    searchItems({ search });
  }, [search, searchItems]);

  return <div className="lg:h-[90vh] bg-bland shadow"> 
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-2 p-2 md:h-full wrap">
        <section className="my-2 py-2 lg:flex-1">
          <div className="p-2 m-2 font-Monserrat rounded base_border">
            <SimpleSearch withSubmit={true} onChange={(e) => updateSearch(e.target.value)} onSubmit={handleSearch} />
            <div className="font-Manjari font-semibold text-sm md:text-base">
              <FilterStatus filtersId={filtersId} handler={(e) => setFilterStatus(e.target.value)} />
              <FilterLanguage filtersId={filtersId} handler={(e) => setLanguage(e.target.value)} />
            </div>
          </div>
          
          <div className={`relative overflow-hidden m-2 p-2 ${ hideCats ? "h-36" :"h-[420px] rounded shadow"} transition-[height] duration-500`}>
           
            <div className={`absolute inset-0 h-full bg-gradient-to-t 
              from-bland from-50% via-bland/80 via-60% to-transparent to-80%
              pointer-events-none ${hideCats ? "opacity-100" : "opacity-0"} 
              transition-opacity duration-700`} 
            />
           
            <div>
              <h2 className="m-2 font-Tangerine text-bland-shadow text-4xl">
                {t("categories")}               
                { isDesktop ? null 
                  : (
                    <span 
                      className={`float-right scale-75 ${!hideCats ? "" : "rotate-180"} transition-transform cursor-pointer`} 
                      onClick={() => setHideCats(prevState => !prevState)}
                    >
                      <ArrowIcon />
                    </span>
                  )
                }
              </h2>
              <SimpleSearch disabled={hideCats} onChange={(e) => setCatSearch(e.target.value)}/>
            </div>

            <ul className={`overflow-y-auto p-2 ${ hideCats ? "h-1/12" : "h-4/6"} transition-[height] duration-500`}>
              {cats?.map((cat) => (
                <Category key={cat.id} disabled={hideCats} cat={cat} catsId={catsId} handler={handleSelectedCats} selectedCats={selectedCats} />
              ))}
            </ul> 
          </div>
        </section>
        
        <PaginatedItems items={items} />
      </div> 
  </div>
};

export default Collect;
