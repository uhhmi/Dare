/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";

import getCategories from "../../services/getCategories.js";
import useMessages from "../ui/useMessages.js";

function useCategories({ selectedGenres = [] } = {}) {
  const { t } = useTranslation();

  const [ genreSearch, setGenreSearch ] = useState("");
  const [ categories, setCategories ] = useState({
    genres: [],
    themes: [],
    formats: []
  });

  const { showMessage } = useMessages();

  useEffect(() => {
    let isMounted = true;
    getCategories()
      .then(data => {
        if (isMounted) setCategories(data || { genres: [], themes: [], formats: [] });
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

  // Genres Only Filter focused for collected search (<Collect /> page)

  const filteredGenres = useMemo(() => {
    const genres = categories.genres;

    if (!genres) return [];
    return genreSearch
      ? genres.filter(g =>
          g.name.toLowerCase().includes(genreSearch.toLowerCase()) || selectedGenres.includes(g.slug)
        )
      : genres;
  }, [categories, genreSearch, selectedGenres]);


  return {
    genres: filteredGenres,
    categories,
    setGenreSearch
  };
}

export default useCategories;
