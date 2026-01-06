/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "./ui/useMessages.js";

import getBook from "../services/getBook.js";

function useBook ({ book }) {
  const { t } = useTranslation();

  const [ data, setData ] = useState(null);
  const [ loading, setLoading ] = useState(false);

  const { showMessage } = useMessages();

  useEffect(() => {
    const getBookData = async () => {
      try {
        setLoading(true);
        const mapBook = await getBook({book})
        setData(mapBook);
      } catch (error) {
        
        if (!error.response) {
          showMessage({ type: "error", message: t("msgBookLoadError") });
          return;
        }

        switch (error.response.status) {
          case 404:
            showMessage({ type: "warning", message: t("msgBookNotFound") });
            break;

          default:
            showMessage({ type: "error", message: t("msgBookLoadError") });
        }
      } finally {
        setLoading(false);
      }
    };

    getBookData();
  }, [book]);
  
  return { data, loading };
}

export default useBook;
