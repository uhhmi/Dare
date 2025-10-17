import { useParams } from "react-router-dom";

import AuthorComponent from "../components/Author.jsx";
import Book404 from "../components/utils/404/404Book.jsx";
import Loading from "../components/utils/Loading.jsx";

import useAuthor from "../hooks/useAuthor.js";

function Author() {
  const { slug } = useParams();
  const { data, loading } = useAuthor({ author: slug });

  return <>
    { loading
        ? <Loading />
        : data 
          ? <AuthorComponent data={data} />
          : <Book404 />
    }
  </>
};

export default Author;