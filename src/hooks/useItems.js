import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import getItems from "../services/getItems.js";
import debounce from "../utils/debounce";

const useStableArray = (array) => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return useMemo(() => array, [JSON.stringify(array)]);
  };

  const useStableValue = (value) => {
    return useMemo(() => value, [value]);
  };

function useItems(params = {}) {
  
  const { selectedCats: incomingCats = [], author: incomingAuthor = null } = params;

  const selectedCats = useStableArray(incomingCats);
  const author = useStableValue(incomingAuthor);

  const [ items, setItems] = useState([]);
  const [ loading, setLoading] = useState(false);
  const [ source, setSource ] = useState("idle");
  const [ sortStatus, setFilterStatus ] = useState("Newest");
  const [ language, setLanguage ] = useState("all");

  const previousSearch = useRef("");

  useEffect(() => {

    if (!author) return;

    const fetchByCategory = async () => {
      try {
        setLoading(true);
        setSource("author");

        const authorItems = await getItems({
          search: author, 
          queryName: "author" 
        });

        setItems(authorItems || []);
      } catch (err) {
        console.error("Category fetch failed:", err);
        setSource("idle");
      } finally {
        setLoading(false);
      }
    }

    fetchByCategory();
  }, [author]);

  useEffect(() => {

    if (
      source === "author" ||
      (source === "idle" && selectedCats.length === 0) ||
      (source === "search" && items.length > 0) ||
      loading
    ) return;
    if (selectedCats.length === 0) {
      if (source === "category") {
        setItems([]);
        setSource("idle");
        return;
      }
    }

    const fetchByCategory = async () => {
      try {
        setLoading(true);
        setSource("category");

        const categoryItems = await getItems({ 
          search: selectedCats, 
          queryName: "category" 
        });

        setItems(categoryItems || []);
      } catch (err) {
        console.error("Category fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchByCategory();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCats]);

  const searchItems = useCallback(async ({ search }) => {
    if (search === previousSearch.current) return;

    try {
      setLoading(true);
      setSource("search");
      previousSearch.current = search;
      const newItems = await getItems({ search });
      setItems(newItems || []);
    } catch (e) {
      setSource("idle");
      throw new Error("something seems to be wrong: " + e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchDebouncedItems = useMemo(() => debounce(searchItems, 300), [searchItems]);

  const filterByCategory = useCallback(
    (items) => {
      if (source === "category") return items;

      return selectedCats && selectedCats.length > 0
        ? items.filter(item =>
            item.categories.some(cat =>
              selectedCats.includes(cat.slug)
            )
          )
        : items;
    },
    [selectedCats, source]
  );

  const filterByLanguage = useCallback(
    (items) => {
      return language === "all"
        ? items
        : items.filter(item => item.language === language);
    },
    [language]
  );

  const sortByStatus = useCallback(
    (items) => {
      const sortedItems = [...items];

      switch (sortStatus) {
        case 'A-Z':
          return sortedItems.sort((a, b) => a.title.localeCompare(b.title));
        case 'Z-A':
          return sortedItems.sort((a, b) => b.title.localeCompare(a.title));
        case 'Newest':
          return sortedItems.sort((a, b) => b.release - a.release);
        case 'Oldest':
          return sortedItems.sort((a, b) => a.release - b.release);
        default:
          return sortedItems;
      }
    },
    [sortStatus]
  );

  const filteredItems = useMemo(() => {
    let filtered = [...items];
    filtered = filterByCategory(filtered);
    filtered = filterByLanguage(filtered);
    filtered = sortByStatus(filtered);
    return filtered;
  }, [items, filterByCategory, filterByLanguage, sortByStatus]);

  return {
    items: filteredItems,
    rawItems: items,
    loading,
    searchItems,
    searchDebouncedItems,
    setFilterStatus,
    setLanguage,
  };
}

export default useItems;
