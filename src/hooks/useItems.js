/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "./ui/useMessages.js";

import getItems from "../services/getItems.js";
import getItemsDetail from "../services/getItemsDetail.js";
import debounce from "../utils/debounce";

const useStableArray = (array) => {
    return useMemo(() => array, [JSON.stringify(array)]);
  };

  const useStableValue = (value) => {
    return useMemo(() => value, [value]);
  };

function useItems(params = {}) {
  const { t } = useTranslation();
  const { showMessage } = useMessages();

  const { selectedGenres: incomingGenres = [], author: incomingAuthor = null } = params;

  const selectedGenres = useStableArray(incomingGenres);
  const author = useStableValue(incomingAuthor);

  const [ items, setItems ] = useState({ books: [], authors: [], genres: [] });
  const [ loading, setLoading ] = useState(false);
  const [ source, setSource ] = useState("idle");
  const [ sortStatus, setFilterStatus ] = useState("Newest");
  const [ language, setLanguage ] = useState("all");

  const previousSearch = useRef("");


// Items Search

  useEffect(() => {

    if (!author) return;

    const fetchByAuthor = async () => {
      try {
        setLoading(true);
        setSource("author");

        const authorItems = await getItemsDetail({
          search: author, 
          queryName: "author" 
        });

        setItems(authorItems);
      } catch (error) {
        if (!error.response) {
          showMessage({ type: "error", message: t("msgBooksLoadError") });
          return;
        }

        switch (error.response.status) {
          case 404:
            showMessage({ type: "warning", message: t("msgBooksNotFound") });
            break;

          default:
            showMessage({ type: "error", message: t("msgBooksLoadError") });
        }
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
        setItems({ books: [], authors: [], genres: [] });
        setSource("idle");
        return;
      }
    }

    const fetchByGenre = async () => {
      try {
        setLoading(true);
        setSource("genre");

        const genreItems = await getItemsDetail({ 
          search: selectedGenres, 
          queryName: "genre" 
        });

        setItems(genreItems);
      } catch (error) {
        if (!error.response) {
          showMessage({ type: "error", message: t("msgBooksLoadError") });
          return;
        }

        switch (error.response.status) {
          case 404:
            showMessage({ type: "warning", message: t("msgBooksNotFound") });
            break;

          default:
            showMessage({ type: "error", message: t("msgBooksLoadError")});
        }
      } finally {
        setLoading(false);
      }
    }

    fetchByGenre();
  }, [selectedGenres]);

  const searchItems = useCallback(async ({ search, mode = "flat" }) => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch || normalizedSearch === previousSearch.current) return;

    previousSearch.current = normalizedSearch;

    try {
      setLoading(true);
      setSource("search");
      previousSearch.current = normalizedSearch;

      let newItems;

      if (mode === "flat") {
        newItems = await getItems({ search }); // ItemsView
      } else {
        newItems = await getItemsDetail({ search }); // ItemsDetailView
      }

      setItems(newItems);

    } catch {
      setSource("idle");
    } finally {
      setLoading(false);
    }
  }, []);

  const searchDebouncedItems = useMemo(() => debounce(searchItems, 300), [searchItems]);

  useEffect(() => {
    return () => {
      searchDebouncedItems.cancel?.();
    };
  }, [searchDebouncedItems]);

  // Items Filter

  const filterByCategory = useCallback(
    (items) => {
      if (source === "genre") return items;

      return selectedGenres && selectedGenres.length > 0
        ? items.filter(book =>
            selectedGenres.includes(book.main_genre?.slug)
          )
        : items;
    },
    [selectedGenres, source]
  );

  const filterByLanguage = useCallback(
    (items) => {
      return language === "all"
        ? items
        : items.filter(book => book.language === language);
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

    const books = Array.isArray(items.books) ? items.books : [];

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
