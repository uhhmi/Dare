import { useState, useCallback, useMemo } from "react";
// const useStableArray = (array) => {
//     return useMemo(() => array, [JSON.stringify(array)]);
//   };

// const useStableValue = (value) => {
//   return useMemo(() => value, [value]);
// };


function useFilters({ books }) {
  const [ language, setLanguage ] = useState("all");
  const [ selectedGenres, setSelectedGenres ] = useState([]);
  const [ sortStatus, setSortStatus] = useState("Newest");

  const toggleGenre = (genre) => {
    setSelectedGenres(prev => {
      if (prev.includes(genre)) {
        return prev.filter(g => g !== genre);
      }

      if (prev.length === 3) {
        return [genre, ...prev.slice(0, 2)];
      }

      return [genre, ...prev];
    });
  };

   const toggleStatus = (status) => {
      setSortStatus(status);
    };
  
    const toggleLanguage = (language) => {
      setLanguage(language);
    };

  const filterByGenres = useCallback(
    (books) => {
      return selectedGenres.length > 0
        ? books.filter(book =>
            selectedGenres.includes(book.main_genre?.slug)
          )
        : books;
    },
    [selectedGenres]
  );

  const filterByLanguage = useCallback(
    (books) => {
      return language === "all"
        ? books
        : books.filter(book => book.language === language);
    },
    [language]
  );

  const sortByStatus = useCallback(
    (books) => {
      const sortedBooks = [...books];

      switch (sortStatus) {
        case 'A-Z':
          return sortedBooks.sort((a, b) => a.title.localeCompare(b.title));
        case 'Z-A':
          return sortedBooks.sort((a, b) => b.title.localeCompare(a.title));
        case 'Newest':
          return sortedBooks.sort((a, b) => b.release - a.release);
        case 'Oldest':
          return sortedBooks.sort((a, b) => a.release - b.release);
        default:
          return sortedBooks;
      }
    },
    [sortStatus]
  );

  const filteredBooks = useMemo(() => {
    const stableBooks = Array.isArray(books) ? books : [];

    let filtered = [...stableBooks];
    filtered = filterByGenres(filtered);
    filtered = filterByLanguage(filtered);
    filtered = sortByStatus(filtered);
    return filtered;
  }, [books, filterByGenres, filterByLanguage, sortByStatus]);

  return {
    filteredBooks,
    selectedGenres,
    sortStatus,
    toggleGenre,
    toggleStatus,
    toggleLanguage
  }
}

export default useFilters;
