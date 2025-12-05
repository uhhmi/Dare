import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { Trans } from "react-i18next/TransWithoutContext";
import { useTranslation } from "react-i18next";

import { AddIcon, ArrowIcon, CollectIcon, RecordIcon } from "../components/utils/icons/UIcons.jsx";
import { SimpleBook, GenreItem } from "../components/utils/Items&Rows.jsx"
import { SearchBar } from "../components/utils/Search.jsx";
import { HomeBooks, NotFound } from "../components/utils/icons/UxIcons.jsx";
import MessageContainer from "../components/utils/Message.jsx";
import Loading from "../components/utils/Loading.jsx";

import { getGenres } from "../services/getGenre.js";
import getBooksByGenre from "../services/getList.js";

import useMessages from "../hooks/ui/useMessages.js"
import useVisible from "../hooks/ui/useVisible.js";

import PropTypes from "prop-types";

const BooksByGenre = ({ books, genre, loading }) => {
  return <article className={`overflow-y-auto sm:overflow-y-auto scroll-smooth py-2
    min-w-sm min-h-96 max-w-full sm:max-w-[80%] md:max-w-[512px] xl:max-w-[600px] sm:max-h-[900px]
    rounded background--${genre === "Science Fiction" ? "scifi" : genre.toLowerCase()}`}
  >
    <h3 className="mx-auto my-2 px-4 py-2 size-fit bg-blando-100 font-Ballet text-center text-bland-shadow text-3xl rounded">{genre}</h3>
    <ul className={`relative overflow-x-auto scroll-smooth flex sm:flex-wrap sm:justify-evenly items-center
      gap-2 m-2 p-2 min-h-80 bg-transparent ${ !Loading && books?.length > 0 ? "backdrop-blur-xs rounded shadow-md" : ""}`}>
      { loading
          ? <Loading />
          : books.map(book => (
              <Link key={book.id} to={`/book/${book.slug}`}>
                <SimpleBook book={book} />
              </Link>
          ))
      }
    </ul>
  </article>
};

function Home () {
  const { t } = useTranslation();

  const [ isDevice, setIsDevice ] = useState(window.innerWidth < 1024);
  const [ books, setBooks ] = useState({
    sciFi: [],
    fable: [],
    uncategorized: []
  });
  const [ genres, setGenres ] = useState([]);
  const [ isLoading, setIsLoading ] = useState(false);

  const visible = useVisible();
  const { messages } = useMessages();

  const genreListRef = useRef(null);

  const scrollGenres = (direction) => {
    if (genreListRef.current) {
      genreListRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsDevice(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [])

  useEffect(() => {
    let isMounted = true;

    const axiosItems = async () => {
      try {
        setIsLoading(true);
        const books = await getBooksByGenre();
        const genres = await getGenres({ limit: 15 });

        if (!isMounted) return;

        setBooks(books || { sciFi: [], fable: [], uncategorized: [] });
        setGenres(genres || []);
      } catch (err) {
        let error;
        const status = err.response?.status;
        if (err.message === "Network Error" && err.code === "ERR_NETWORK")
          error = t("ERR_NETWORK");
        else {
          switch (status) {
            case 401: error = t("ERR_401"); break;
            case 403: error = t("ERR_403"); break;
            case 404: error = t("ERR_404"); break;
            default: error = t("ERR_DEFAULT");
          }
        }
        console.error(error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    axiosItems();

    return () => { isMounted = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const darkMode = localStorage.getItem("darkMode") === "true";

  const getVideoSrc = (type) => {
    const device = isDevice ? "Mobile" : "Desktop";
    const darkSuffix = darkMode ? "_Dark" : "";
    return `/videos/${device}_${type}${darkSuffix}.mp4`;
  };

  return <>
    { messages && <MessageContainer messages={messages}/>}
    <div className="bg-bland shadow">
      <section className="flex flex-col md:flex-row md:gap-5 p-5 justify-center dark:text-gray-300 wrap">
        <div className="h-fit md:w-96 mt-2 pt-2 font-Montserrat text-center md:text-right">
          <h1 className="text-xl dark:text-gray-100 tracking-wider">
          <Trans i18nKey="homeTitle">
            Welcome to <span className="font-Ballet text-4xl">Dare</span>.
          </Trans>
          </h1>
          <h2 className="text-lg indent-10 m-2">{t("homeSubTitle")}</h2>
          <p className="m-2">
            <Trans i18nKey="homeParagraph">
              this page was created by uhmi , <a href="#footer" className="text-blue-400 hover:text-blue-600 visited:text-purple-500">see more.</a>
            </Trans>
          </p>
          <SearchBar className="top-14 -right-0 md:left-0"/>
        </div>
        <div className="m-auto md:m-0">
          <HomeBooks/>
        </div>     
      </section>
    </div>

    <article className="my-10 p-4 size-fit bg-bland font-Manjari text-center md:text-lg text-bland-shadow/80 md:base_border wrap">
        
        <h3>{t("homeInspired")}<strong className="text-morpho-100">Internet Archive & Project Gutenberg</strong></h3>
        <p>{t("homeDedicatory")}</p>
        <p>{t("homeRecomendation")}</p>

        <div className="flex justify-center gap-2 m-2 p-2">
          <a href="https://archive.org/">
            <img src="/images/IA.png" alt="" className="rounded"/>
          </a>

          <a href="https://www.gutenberg.org/">
            <img src="/images/PG.png" alt="" className="h-full md:h-fit rounded" />
          </a>
        </div>
    </article>

    <section className="flex flex-wrap flex-col lg:flex-row items-center md:justify-center gap-10 lg:gap-1 xl:gap-4 my-10 py-4 wrap">
      <BooksByGenre books={books.sciFi} genre="Science Fiction" loading={isLoading}/>
      <BooksByGenre books={books.fable} genre="Fable" loading={isLoading}/>
      <BooksByGenre books={books.uncategorized} genre="Uncategorized" loading={isLoading}/>
    </section>

    <article className="my-10 md:p-4 max-w-full lg:max-w-[940px] xl:max-w-[1140px] 2xl:max-w-[1510px] bg-bland rounded shadow-md wrap">
      <h3 className="m-2 p-2 font-Tangerine text-3xl text-center text-bland-shadow">
        <Trans i18nKey="homeGenres">
          Browse and find new books from your favorite <strong>genres</strong>
        </Trans>
      </h3>
      { !isDevice &&
        <div className="flex justify-end gap-2 p-2 m-2">
          <span
            className="p-2 bg-blando-300 rounded shadow shadow-bland-shadow/20 hover:shadow-md hover:cursor-pointer transition-shadow duration-300 ease-in-out"
            onClick={() => scrollGenres("left")}
          >
            <ArrowIcon direction="left"/>
          </span>
          <span
            className="p-2 bg-blando-300 rounded shadow shadow-bland-shadow/20 hover:shadow-md hover:cursor-pointer transition-shadow duration-300 ease-in-out"
            onClick={() => scrollGenres("right")}
          >
            <ArrowIcon direction="right" />  
          </span>  
        </div>
      }
      <ul
        ref={genreListRef}
        className={`relative flex flex-nowrap overflow-x-auto gap-2 p-2 min-h-40 ${ !isDevice && "scrollbar-hidden"}`}
      >
        { isLoading
            ? <Loading />
            : genres.map((genre) => (
                <GenreItem key={genre.id} picture={genre.picture} name={genre.name} slug={genre.slug} />
            ))
        }

        { !isLoading && genres?.length > 0 
            && <Link 
                to="/genres" 
                className="self-center flex place-items-center px-16 h-36 bg-bland-shadow/10 hover:bg-bland-shadow/20
                  rounded shadow-md hover:shadow-lg transition-all duration-300 ease-in-out"
              >
                <AddIcon />
              </Link>
        }
          
      </ul>
    </article>

    <section>
      <h3 className="mx-auto p-2 size-fit bg-blando-100 font-Tangerine font-semibold text-4xl text-center text-bland-shadow rounded shadow">{t("homeFeatures")}</h3>
  
      <article className="mx-1 my-4 lg:mx-0 flex flex-col sm:flex-row justify-center bg-bland">
        <div className="flex flex-col p-4 m-4 max-w-2xl bg-bland-shadow/10 rounded">
          <div className="font-Manjari text-bland-shadow/80">
            <h4 className="font-bold text-center text-bland-shadow">
              {t("featureCollectTitle")}
              <CollectIcon style="mx-auto" />
            </h4>
            <p className="m-2 text-center lg:text-lg">{t("featureCollectParagraph")}</p>
          </div>
          <video autoPlay muted loop playsInline className="p-2 bg-blando-100 rounded shadow">
            <source src={getVideoSrc("Collect")}/>
          </video>
        </div>

        <div className="flex flex-col p-4 m-4 max-w-2xl bg-bland-shadow/10 rounded">
          <div className="font-Manjari text-bland-shadow/80 rounded">
            <h4 className="font-bold text-center text-bland-shadow">
              {t("featureRecordTitle")}
              <RecordIcon style={{ margin: "auto"}}/>
            </h4>
            <p className="m-2 text-center lg:text-lg">{t("featureRecordParagraph")}</p>
          </div>
          <video autoPlay muted loop playsInline className="p-2 bg-blando-100 rounded shadow">
            <source src={getVideoSrc("Record")}/>
          </video>
        </div>
      </article>
      <p className="p-2 m-2 bg-blando-100 font-Manjari font-bold text-sm text-center text-bland-shadow rounded shadow">Dare es completamente funcional sin estas caracteristicas así que puede leer sus libros incluso sin registrarse.</p>
    </section>

    <span className={`fixed bottom-5 right-5 z-20 p-1 size-12 
      bg-radial from-emerald-500 via-emerald-400 to-emerald-300 rounded-full shadow
      hover:scale-105 ${visible ? "translate-y-0" : "translate-y-20"}
      transition-transform duration-300 ease-in-out`}>
      <Link to="/thanks">
        <NotFound home/>
      </Link>
    </span>
</>
  
};

export default Home;

BooksByGenre.propTypes = {
  books: PropTypes.array.isRequired,
  title: PropTypes.string.isRequired,
  loading: PropTypes.bool
};
