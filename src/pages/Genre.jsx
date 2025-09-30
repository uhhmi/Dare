import { useParams } from "react-router-dom";
import useItems from "../hooks/useItems";
import useCats from "../hooks/useCats";

import { GenreComponent } from "../components/Genres.jsx";
import Loading from "../components/utils/Loading.jsx";

function Genre () {
  const { slug } = useParams();
  const { category } = useCats({ category: slug });
  const { items, setFilterStatus, setLanguage, loading } = useItems({ selectedCats: slug });

  return <>
    { loading
        ? <Loading />
        : items
          ? <GenreComponent 
              genre={category} 
              data={items} handleLanguage={(e) => setLanguage(e.target.value)} 
              handleStatus={(e) => setFilterStatus(e.target.value)} 
            />
          : <Book404 />
    }
  </>
};

export default Genre;
