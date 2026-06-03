import { useParams } from "react-router-dom";

import { CategoryComponent } from "../components/Categories.jsx";

import Genre404 from "../components/utils/404/Genre404.jsx";
import Loading from "../components/utils/Loading.jsx";

import useCategory from "../hooks/Categories/useCategory.js";

function Category () {
  const { slug } = useParams();
  const { category, loading } = useCategory({ slug: slug });


  return <>
    { loading
        ? <Loading />
        : category !== null
          ? <CategoryComponent category={category}/>
          : <Genre404 />
    }
  </>
};

export default Category;
