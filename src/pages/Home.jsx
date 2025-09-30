import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { Trans } from "react-i18next/TransWithoutContext";
import { useTranslation } from "react-i18next";

import { AddIcon, ArrowIcon, CollectIcon, RecordIcon } from "../components/utils/icons/UIcons.jsx";
import { SimpleItem, GenreItem } from "../components/utils/Items&Rows.jsx"
import { SearchBar } from "../components/utils/Search.jsx";
import { HomeBooks, NotFound } from "../components/utils/icons/UxIcons.jsx";
import MessageContainer from "../components/utils/Message.jsx";

import { getCategories } from "../services/getCategory.js";
import getBooksByCategory from "../services/getList.js";

import useMessages from "../hooks/ui/useMessages.js"
import useVisible from "../hooks/ui/useVisible.js";

import PropTypes from "prop-types";

const BooksByCategory = ({ books, category }) => {
  return <article className={`overflow-y-auto sm:overflow-y-auto scroll-smooth py-2
    max-w-full sm:max-w-[80%] md:max-w-[512px] xl:max-w-[600px] sm:max-h-[900px]  
    rounded background--${category === "Science Fiction" ? "scifi" : category.toLowerCase()}`}
  >
    <h3 className="mx-auto my-2 px-4 py-2 size-fit bg-blando-100 font-Ballet text-center text-bland-shadow text-3xl rounded">{category}</h3>
    <ul className="overflow-x-auto scroll-smooth flex sm:flex-wrap sm:justify-evenly
      gap-1.5 xl:gap-4 p-2 bg-transparent backdrop-blur-xs rounded shadow-md">
      { books.map(book => (
          <Link key={book.id} to={`/book/${book.slug}`}>
            <SimpleItem item={book} />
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
    const fetchItemsList = async () => {
      try {
        const data = await getBooksByCategory();
        setBooks(data || {
          sciFi: [],
          fable: [],
          uncategorized: []
          }
        );
      } catch (err) {
        console.log(err)
      }
    };

    fetchItemsList();
  }, [])

  useEffect(() => {
    const fetchItemsList = async () => {
      try {
        const data = await getCategories({ limit: 15 });
        setGenres(data || []);
      } catch (err) {
        console.log(err)
      }
    };

    fetchItemsList();
  }, [])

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
          <SearchBar className="top-14 -right-10 md:left-0"/>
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
      <BooksByCategory books={books.sciFi} category="Science Fiction"/>
      <BooksByCategory books={books.fable} category="Fable"/>
      <BooksByCategory books={books.uncategorized} category="Uncategorized"/>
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
        className={`flex flex-nowrap overflow-x-auto gap-2 p-2 ${ !isDevice && "scrollbar-hidden"}`}
      >
        { genres.map((genre) => (
            <GenreItem key={genre.id} picture={genre.picture} name={genre.name} slug={genre.slug} />
          ))
        }
        <Link 
          to="/genres" 
          className="self-center flex place-items-center px-16 h-36 bg-bland-shadow/10 hover:bg-bland-shadow/20
            rounded shadow-md hover:shadow-lg transition-all duration-300 ease-in-out"
        >
          <AddIcon />
        </Link>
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

BooksByCategory.propTypes = {
  items: PropTypes.array.isRequired,
  title: PropTypes.string.isRequired,
};