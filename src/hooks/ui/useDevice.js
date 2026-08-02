// This hook is exclusively for PaginatedItems a component form Collect and Record
// its purpose its to determine the size of the screen to assign a number of displayed items.

import { useState, useEffect } from 'react';

const useDevice = () => {
  const [ booksPerPage, setBooksPerPage ] = useState(8);
  const [ recordsPerPage, setRecordsPerPage ] = useState(7);
  const columns = Math.ceil(booksPerPage / 2);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1800) { // 2k / 4k
        setBooksPerPage(16);
      } else if (width >= 1536) { // 2xl
        setBooksPerPage(12);
      } else if (width >= 1280) { // xl
        setBooksPerPage(10);
      } else if (width >= 1024) { // lg
        setBooksPerPage(8);
      } else { // md
        setBooksPerPage(20);
      } 
    };

    // Set initial value
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1024) { // xl
        setRecordsPerPage(8);
      } else if (width >= 768) { // md
        setRecordsPerPage(5);
      } else { // md
        setRecordsPerPage(14);
      }
    };

    // Set initial value
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { booksPerPage, recordsPerPage, columns };
};

export default useDevice;