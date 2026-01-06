/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, useMemo } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "./ui/useMessages.js";

import getCollection from "../services/getCollection.js";

const useCollection = ({ collectionSearch, bookId }) => {
  const { t } = useTranslation();

  const [ collection, setCollection ] = useState([]);

  const { showMessage } = useMessages();

  useEffect(() => {
    let isMounted = true;
    getCollection()
      .then(data => {

        if (isMounted) setCollection(data || []);

      }).catch((error) => {
        if (!error.response) {
          showMessage({ type: "error", message: t("msgCollectionLoadError") });
          return;
        }

        switch (error.response.status) {
          case 404:
            showMessage({ type: "warning", message: t("msgCollectionNotFound") });
            break;

          default:
            showMessage({ type: "error", message: t("msgCollectionLoadError")});
        }
    });

    return () => isMounted = false;
  }, [])

  // under renovations
  
  const filteredCollection = useMemo(() => {
    // const booksInCollection = new Set(records.map(record => record.collected_book_id));
    const newCollection = collection; //.filter(item => {
    //   return !(booksInCollection.has(item.id));
    // })

    return newCollection.filter(item => // collectionSearch
      item.title.toLowerCase().includes(collectionSearch.toLowerCase()) ||
      item.id === bookId
    );
      // : newCollection
  }, [collection, collectionSearch, bookId]);

  return { collection: filteredCollection };
};

export default useCollection;
