/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "./ui/useMessages.js";

import getAuthor from "../services/getAuthor.js";

function useAuthor ({ author }) {
  const { t } = useTranslation();

  const [ data, setData ] = useState(null);
  const [ loading, setLoading ] = useState(false);

  const { showMessage } = useMessages();

  useEffect(() => {
    const getBookData = async () => {
      
      try {
        setLoading(true);
        const mapBook = await getAuthor({author});
        setData(mapBook);
      } catch (error) {

        if (!error.response) {
          showMessage({ type: "error", message: t("msgAuthorLoadError") });
          return;
        }

        switch (error.response.status) {
          case 404:
            showMessage({ type: "warning", message: t("msgAuthorNotFound") });
            break;

          default:
            showMessage({ type: "error", message: t("msgAuthorLoadError") });
        }
      } finally {
        setLoading(false);
      }
    };

    getBookData();
  }, [author]);
  
  return { data, loading };
}

export default useAuthor;
