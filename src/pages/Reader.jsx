import { useParams } from "react-router-dom";

import BookReader from "../components/reader/BookReader.jsx";
import Book404 from "../components/utils/404/Book404.jsx";
import Loading from "../components/utils/Loading.jsx";

import useBook from "../hooks/useBook.js";


function Reader () {
  const { slug } = useParams();
  const { data, loading } = useBook({ book: slug });
  
  return <>
    {
      loading 
        ? <Loading />
        : data 
          ? <BookReader pdfUrl={data.book.book} slugID={data.book.slug}/>
          : <Book404 />
    }
  </>
}
  
export default Reader;
