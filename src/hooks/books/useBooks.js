import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "../ui/useMessages.js";

import getBooks from "../../services/books/getBooks.js";
import debounce from "../../utils/debounce.js";

// For Searching in Collect Page, Books Exclusive.

function useBooks() {
  const { t } = useTranslation();
  const { showMessage } = useMessages();

  const [ books, setBooks ] = useState([]);
  const [ loading, setLoading ] = useState(false);

  const previousSearch = useRef("");

  // By Search
  const searchBooks = useCallback(async ({ search }) => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch || normalizedSearch === previousSearch.current) return;

    previousSearch.current = normalizedSearch;

    try {
      setLoading(true);

      const newBooks = await getBooks({ search });   

      setBooks(newBooks);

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
  }, [showMessage, t]);

  const searchDebouncedBooks = useMemo(() => debounce(searchBooks, 300), [searchBooks]);

  useEffect(() => {
    return () => {
      searchDebouncedBooks.cancel?.();
    };
  }, [searchDebouncedBooks  ]);

  return {
    books,
    loading,
    searchBooks,
    searchDebouncedBooks,
  };
}

export default useBooks;
