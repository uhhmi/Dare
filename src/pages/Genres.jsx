import { GenresList } from "../components/Genres.jsx";

import useGenre from "../hooks/useGenre.js";

function Genres () {
  const { genres } = useGenre({ many: true });
  
  return <section className="wrap">
    <GenresList genres={genres} />
  </section>
};

export default Genres;
