import { useEffect, useState, useMemo } from "react";
import getCollection from "../services/getCollection";

const useCollection = ({ collectionSearch, bookId }) => {
  const [ collection, setCollection ] = useState([]);

  useEffect(() => {
    let isMounted = true;
    getCollection()
      .then(data => {
        if (isMounted) setCollection(data || []);
      })
      .catch(error => console.error("Error fetching collection:", error));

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
