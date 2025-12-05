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
  
  const { selectedGenres: incomingGenres = [], author: incomingAuthor = null } = params;

  const selectedGenres = useStableArray(incomingGenres);
  const author = useStableValue(incomingAuthor);

  const [ items, setItems] = useState({ books: [], authors: [], genres: [] });
  const [ loading, setLoading] = useState(false);
  const [ source, setSource ] = useState("idle");
  const [ sortStatus, setFilterStatus ] = useState("Newest");
  const [ language, setLanguage ] = useState("all");

  const previousSearch = useRef("");

  useEffect(() => {

    if (!author) return;

    const fetchByAuthor = async () => {
      try {
        setLoading(true);
        setSource("author");

        const authorItems = await getItems({
          search: author, 
          queryName: "author" 
        });

        setItems(authorItems);
      } catch (err) {
        console.error("Author books fetch failed:", err);
        setSource("idle");
      } finally {
        setLoading(false);
      }
    }

    fetchByAuthor();
  }, [author]);

  useEffect(() => {

    if (
      source === "author" ||
      (source === "idle" && selectedGenres.length === 0) ||
      (source === "search" && items.books?.length > 0) ||
      loading
    ) return;

    if (selectedGenres.length === 0) {
      if (source === "genre") {
        setItems([]);
        setSource("idle");
        return;
      }
    }

    const fetchByGenre = async () => {
      try {
        setLoading(true);
        setSource("genre");

        const genreItems = await getItems({ 
          search: selectedGenres, 
          queryName: "genre" 
        });

        setItems(genreItems);
      } catch (err) {
        console.error("Fetch by genre failed:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchByGenre();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGenres]);

  const searchItems = useCallback(async ({ search, simple }) => {
    if (search === previousSearch.current) return;

    try {
      setLoading(true);
      setSource("search");
      previousSearch.current = search;
      const newItems = await getItems({ search, simple });
      setItems(newItems);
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
      if (source === "genre") return items;

      return selectedGenres && selectedGenres.length > 0
        ? items.filter(item =>
            item.genres.some(g =>
              selectedGenres.includes(g.slug)
            )
          )
        : items;
    },
    [selectedGenres, source]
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

    const books = items.books ?? [];

    let filtered = [...books];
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
