import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";

import getSearch from "../services/getSearch.js";

import useMessages from "./ui/useMessages.js";

import debounce from "../utils/debounce.js";

function useSearch() {
  const previousSearch = useRef("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  const { showMessage } = useMessages();


  const searchItems = useCallback(async ({ search }) => {
      const normalizedSearch = search.trim().toLowerCase();

      if (!normalizedSearch || normalizedSearch === previousSearch.current) return;

      previousSearch.current = normalizedSearch;

      try {
        setLoading(true);

        const newItems = await getSearch({ search });
        setItems(newItems);

      } catch (error) {

        setItems([]);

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
    }, [showMessage, t]);

    const searchDebouncedItems = useMemo(() => debounce(searchItems, 300), [searchItems]);

    useEffect(() => {
      return () => {
        searchDebouncedItems.cancel?.();
      };
    }, [searchDebouncedItems]);

    return {
      items,
      loading,
      searchItems,
      searchDebouncedItems,
    };
}

export default useSearch;
