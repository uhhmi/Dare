import { useState, useEffect, useMemo } from "react";
import { getGenre, getGenres } from "../services/getGenre.js";

function useGenre({ selectedGenres = [], genre = null, many = false } = {}) {
  const [ genres, setGenres ] = useState([]);
  const [ singleGenre, setSingleGenre ] = useState(null);
  const [ genreSearch, setGenreSearch ] = useState("");

  useEffect(() => {
    if (!many) return;

    let isMounted = true;
    getGenres()
      .then(data => {
        if (isMounted) setGenres(data);
      })
      .catch(error => console.error("Error fetching genres:", error));

    return () => isMounted = false;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (many) return;

    let isMounted = true;
    getGenre({ genre })
      .then(data => {
        if (isMounted) setSingleGenre(data);
      })
      .catch(error => console.error("Error fetching genre:", error));

    return () => isMounted = false;
  // eslint-disable-next-line react-hooks/exhaustive-deps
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
