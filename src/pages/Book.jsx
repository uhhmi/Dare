import { useParams } from "react-router-dom";

import BookComponent from "../components/Book.jsx";
import Book404 from "../components/utils/404/Book404.jsx";
import Loading from "../components/utils/Loading.jsx";

import useAuth from "../hooks/useAuth.js";
import useBook from "../hooks/useBook.js";

function Book () {
  const { isAuthenticated } = useAuth();
  const { slug } = useParams();
  const { data, loading } = useBook({book: slug});

  return <>
    { loading
        ? <Loading />
        : data 
          ? <BookComponent data={data} isAuthenticated={isAuthenticated} />
          : <Book404 />
    }
  </>
};

export default Book;
