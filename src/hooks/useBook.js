import { useState, useEffect } from "react";
import getBook from "../services/getBook.js";

function useBook ({ book }) {
  const [ data, setData ] = useState(null);
  const [ loading, setLoading ] = useState(false);

  useEffect(() => {
    const getBookData = async () => {
      
      try {
        setLoading(true);
        const mapBook = await getBook({book})
        setData(mapBook);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getBookData();
  }, [book]);
  
  return { data, loading };
}

export default useBook;