import { useParams } from "react-router-dom";
import BookReader from "../components/reader/BookReader.jsx";
import useBook from "../hooks/useBook.js";
import Book404 from "../components/utils/404/404Book.jsx";
import Loading from "../components/utils/Loading.jsx";

function Reader () {
  const { slug } = useParams();
  const { data, loading } = useBook({ book: slug });
  
  return <>
   {
    loading 
      ? <Loading />
      : data 
        ? <BookReader pdfUrl={data.book.book} />
        : <Book404 />
   }
  </>
}
  
export default Reader;