import { useParams } from "react-router-dom";

import { GenreComponent } from "../components/Genres.jsx";

import Genre404 from "../components/utils/404/Genre404.jsx";
import Loading from "../components/utils/Loading.jsx";

import useItems from "../hooks/useItems.js";
import useGenre from "../hooks/useGenre.js";

function Genre () {
  const { slug } = useParams();
  const { genre } = useGenre({ genre: slug });
  const { items, setFilterStatus, setLanguage, loading } = useItems({ selectedGenres: slug });

  console.log(items)
  return <>
    { loading
        ? <Loading />
        : items.length > 0
          ? <GenreComponent 
              genre={genre} 
              data={items}
              onChangeStatus={(e) => setFilterStatus(e.target.value)}  
              onChangeLanguage={(e) => setLanguage(e.target.value)} 
            />
          : <Genre404 />
    }
  </>
};

export default Genre;
