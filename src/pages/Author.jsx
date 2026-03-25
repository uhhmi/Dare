import { useParams } from "react-router-dom";

import AuthorComponent from "../components/Author.jsx";
import Author404 from "../components/utils/404/Author404.jsx";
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
          : <Author404 />
    }
  </>
};

export default Author;
