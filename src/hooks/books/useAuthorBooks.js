import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "../ui/useMessages.js";

import getAuthorBooks from "../../services/books/getAuthorBooks.js";

function useAuthorBooks({ slug }) {
  const [ books, setBooks ] = useState([]);
  const [ loading, setLoading ] = useState(false);

  const { showMessage } = useMessages();
  const { t } = useTranslation();

  useEffect(() => {

    if (!slug) return;

    const fetchByAuthor = async () => {
      try {
        setLoading(true);

        const authorBooks = await getAuthorBooks({slug});

        setBooks(authorBooks);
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
  }, [slug, showMessage, t]);

  return { books, loading };
}

export default useAuthorBooks;
