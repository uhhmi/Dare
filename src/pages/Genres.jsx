import useCats from "../hooks/useCats.js";
import { GenresList } from "../components/Genres.jsx";

function Genres () {
  const { cats } = useCats({ many: true });
  return <section className="wrap">
    <GenresList genres={cats} />
  </section>
  
};

export default Genres;