import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "../ui/useMessages.js";

import getCategoryBooks from "../../services/books/getCategoryBooks.js";

function useCategoryBooks({ category }) {
  const [ books, setBooks ] = useState([]);
  const [ loading, setLoading ] = useState(false);
  
  const { showMessage } = useMessages();
  const { t } = useTranslation();

  useEffect(() => {
    if (!category) return;

    const fetchByGenre = async () => {
      try {
        setLoading(true);

        const genreItems = await getCategoryBooks({ category });

        setBooks(genreItems);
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
  }, [category, showMessage, t]);

  return { books, loading };
}

export default useCategoryBooks;
