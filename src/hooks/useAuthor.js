import { useState, useEffect } from "react";
import getAuthor from "../services/getAuthor.js";

function useAuthor ({ author }) {
  const [ data, setData ] = useState(null);
  const [ loading, setLoading ] = useState(false);

  useEffect(() => {
    const getBookData = async () => {
      
      try {
        setLoading(true);
        const mapBook = await getAuthor({author})
        setData(mapBook);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getBookData();
  }, [author]);
  
  return { data, loading };
}

export default useAuthor