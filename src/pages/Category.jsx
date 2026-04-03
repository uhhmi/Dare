import { useParams } from "react-router-dom";

import { CategoryComponent } from "../components/Categories.jsx";

import Genre404 from "../components/utils/404/Genre404.jsx";
import Loading from "../components/utils/Loading.jsx";

import useItems from "../hooks/useItems.js";
import useCategory from "../hooks/Categories/useCategory.js";

function Category () {
  const { slug } = useParams();
  const { category } = useCategory({ slug: slug });
  const { items, setFilterStatus, setLanguage, loading } = useItems({ selectedGenres: slug });

  return <>
    { loading
        ? <Loading />
        : category !== null
          ? <CategoryComponent 
              category={category} 
              data={items}
              onChangeStatus={(e) => setFilterStatus(e.target.value)}  
              onChangeLanguage={(e) => setLanguage(e.target.value)} 
            />
          : <Genre404 />
    }
  </>
};

export default Category;
