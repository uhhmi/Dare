import { useParams } from "react-router-dom";

import { GenreComponent } from "../components/Genres.jsx";
import Loading from "../components/utils/Loading.jsx";

import useItems from "../hooks/useItems.js";
import useGenre from "../hooks/useGenre.js";

function Genre () {
  const { slug } = useParams();
  const { genre } = useGenre({ genre: slug });
  const { items, setFilterStatus, setLanguage, loading } = useItems({ selectedGenres: slug });

  return <>
    { loading
        ? <Loading />
        : items
          ? <GenreComponent 
              genre={genre} 
              data={items} handleLanguage={(e) => setLanguage(e.target.value)} 
              handleStatus={(e) => setFilterStatus(e.target.value)} 
            />
          : <Book404 />
    }
  </>
};

export default Genre;
