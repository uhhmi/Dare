import { useState, useEffect, useMemo } from "react";
import { getCategories, getCategory } from "../services/getCategory";

function useCats({ selectedCats = [], category = null, many = false } = {}) {
  const [ cats, setCats ] = useState([]);
  const [ singleCategory, setSingleCategory ] = useState(null);
  const [ catSearch, setCatSearch ] = useState("");

  useEffect(() => {
    if (!many) return;

    let isMounted = true;
    getCategories()
      .then(data => {
        if (isMounted) setCats(data);
      })
      .catch(error => console.error("Error fetching cats:", error));

    return () => isMounted = false;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (many) return;

    let isMounted = true;
    getCategory({ category })
      .then(data => {
        if (isMounted) setSingleCategory(data);
      })
      .catch(error => console.error("Error fetching category:", error));

    return () => isMounted = false;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const filteredCats = useMemo(() => {
    if (!cats) return;
    return catSearch
      ? cats.filter(cat =>
          cat.name.toLowerCase().includes(catSearch.toLowerCase()) || selectedCats.includes(cat.slug)
        )
      : cats;
  }, [catSearch, cats, selectedCats]);


  return { 
    cats: filteredCats,
    category: singleCategory,
    setCatSearch
  };
}

export default useCats;
