import { CategoriesList } from "../components/Categories.jsx";

import useCategories from "../hooks/Categories/useCategories.js";

function Categories () {
  const { categories } = useCategories();
  
  return <section className="wrap">
    <CategoriesList 
      genres={categories.genres} 
      themes={categories.themes} 
      formats={categories.formats} 
    />
  </section>
};

export default Categories;
