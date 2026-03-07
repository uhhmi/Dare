/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";

import useMessages from "./ui/useMessages.js";
import { getGenre, getGenres } from "../services/getGenre.js";

function useGenre({ selectedGenres = [], genre = null, many = false } = {}) {
  const { t } = useTranslation();

  const [ genres, setGenres ] = useState([]);
  const [ singleGenre, setSingleGenre ] = useState(null);
  const [ genreSearch, setGenreSearch ] = useState("");

  const { showMessage } = useMessages();

  useEffect(() => {
    if (!many) return;

    let isMounted = true;
    getGenres()
      .then(data => {

        if (isMounted) setGenres(data);
      
      }).catch((error) => {
        if (!error.response) {
          showMessage({ type: "error", message: t("msgGenresLoadError") });
          return;
        }

        switch (error.response.status) {
          case 404:
            showMessage({ type: "warning", message: t("msgGenresNotFound") });
            break;

          default:
            showMessage({ type: "error", message: t("msgGenresLoadError") });
        }
      });

    return () => isMounted = false;
  }, []);

  useEffect(() => {
    if (many) return;

    let isMounted = true;
    getGenre({ genre })
      .then(data => {

        if (isMounted) setSingleGenre(data || null);
      
      }).catch((error) => {
        if (!error.response) {
          showMessage({ type: "error", message: t("msgGenreLoadError") });
          return;
        }

        switch (error.response.status) {
          case 404:
            showMessage({ type: "warning", message: t("msgGenreNotFound") });
            break;

          default:
            showMessage({ type: "error", message: t("msgGenreLoadError") });
        }
      });

    return () => isMounted = false;
  }, [genre]);

  const filteredGenres = useMemo(() => {
    if (!genres) return;
    return genreSearch
      ? genres.filter(g =>
          g.name.toLowerCase().includes(genreSearch.toLowerCase()) || selectedGenres.includes(g.slug)
        )
      : genres;
  }, [genreSearch, genres, selectedGenres]);


  return { 
    genres: filteredGenres,
    genre: singleGenre,
    setGenreSearch
  };
}

export default useGenre;
