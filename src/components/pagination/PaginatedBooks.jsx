import { useState, useEffect, memo } from "react";
import { useTranslation } from "react-i18next";

import { ArrowIcon, BookIcon } from "../utils/icons/UIcons.jsx";
import { CollectBook } from "../utils/Items/BookItems.jsx";

import useDevice from "../../hooks/ui/useDevice.js";

import PropTypes from "prop-types";

const PaginatedBooks = memo(({ books, source }) => {

  const { t } = useTranslation();

  const { booksPerPage, columns } = useDevice();

  const refinedBooksPerPage = source === "author" ? Math.ceil(booksPerPage / 2) : booksPerPage;

  const totalPages = Math.ceil(books.length / refinedBooksPerPage);
  
  const [ collectedIds, setCollectedIds ] = useState(new Set());
  const [ currentPage, setCurrentPage ] = useState(1);

  const startIndex = (currentPage - 1) * refinedBooksPerPage;
  const endIndex = startIndex + refinedBooksPerPage;
  const currentBooks = books.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [booksPerPage]);

  useEffect(() => {
    const initiallyCollected = new Set(
      books.filter(item => item.is_collected).map(item => item.id)
    )
    setCollectedIds(initiallyCollected)
  }, [books])

  const handleCollectIds = (itemId) => {
    setCollectedIds( prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) newSet.delete(itemId);
      else newSet.add(itemId);
      
      return newSet;
    });
  };

  return <div className="overflow-hidden lg:flex-2 xl:flex-3">
    <div className={`item-container lg:h-[calc(100%-3rem)]`}>
      {books && books?.length ? (
        <ul
          className="overflow-x-hidden flex lg:grid flex-wrap justify-around gap-2 md:gap-4 p-2 overflow-y-auto
          lg:max-h-[80vh] min-h-[200px]"
          style={{
            gridTemplateRows: "repeat(auto, 1fr)",
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`
          }}
        >
          { currentBooks.map((book) => (
              <CollectBook
                key={book.id}
                book={book}
                isCollected={collectedIds.has(book.id)}
                onToggleCollect={handleCollectIds}
              />
            ))
          }
        </ul>
      ) : (
        <div className="flex flex-col items-center p-7 animate-pulse">
          <BookIcon />
          <span className="font-Tangerine text-bland-shadow text-4xl">
            {t("collectNoItems")}
          </span>
        </div>
      )}
    </div>

    {/* Pagination */}
    
    {books && books.length > 0 && (
      <div className="relative bottom-0 flex justify-center items-center gap-2 p-4 font-Manjari font-semibold text-bland-shadow">

        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="py-2 px-3 rounded hover:bg-bland-shadow/10 disabled:opacity-50"
        >
          <ArrowIcon direction="left"/>
        </button>

        {/* First page */}
        <button
          onClick={() => setCurrentPage(1)}
          className={`py-2 px-4 rounded hover:bg-bland-shadow/10 ${
            currentPage === 1 ? "bg-bland-shadow/10" : ""
          }`}
        >
          1
        </button>

        {/* Ellipsis */}
        {currentPage > 3 && <span className="px-2">...</span>}

        {/* Middle pages */}
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter(page => 
            page > 1 && 
            page < totalPages && 
            Math.abs(page - currentPage) <= 2
          )
          .map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`py-2 px-4 rounded hover:bg-bland-shadow/10 ${
                currentPage === page ? "bg-bland-shadow/10" : ""
              }`}
            >
              {page}
            </button>
          ))}

        {currentPage < totalPages - 2 && <span className="px-2">...</span>}

        {/* Last page */}
        {totalPages > 1 && (
          <button
            onClick={() => setCurrentPage(totalPages)}
            className={`py-2 px-4 rounded hover:bg-bland-shadow/10 ${
              currentPage === totalPages ? "bg-bland-shadow/10" : ""
            }`}
          >
            {totalPages}
          </button>
        )}

        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="py-2 px-3 rounded hover:bg-bland-shadow/10 disabled:opacity-50"
        >
          <ArrowIcon direction="right"/>
        </button>
      </div>
    )}
  </div>
});

export default PaginatedBooks;

PaginatedBooks.propTypes = {
  books: PropTypes.array.isRequired,
  source: PropTypes.string.isRequired
};
