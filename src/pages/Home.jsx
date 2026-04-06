import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { Trans } from "react-i18next/TransWithoutContext";
import { useTranslation } from "react-i18next";

import { AddIcon, ArrowIcon, CollectIcon, RecordIcon, CogwheelIcon } from "../components/utils/icons/UIcons.jsx";
import { SimpleBook } from "../components/utils/Items/BookItems.jsx";
import { GenreItem } from "../components/utils/Items/CategoryItems.jsx"
import { SearchBar } from "../components/utils/Search.jsx";
import { HomeBooks, WomanWakingUpIcon } from "../components/utils/icons/UxIcons.jsx";
import { OrigamiHeartIcon } from "../components/utils/icons/UxPins.jsx";
import { WarningIcon } from "../components/utils/icons/UIcons.jsx";
import Loading from "../components/utils/Loading.jsx";

import useMessages from "../hooks/ui/useMessages.js";
import useLazyLoad from "../hooks/ui/useLazyLoad.js";

import getCategories from "../services/getCategories.js";
import getBooksByGenre from "../services/getList.js";

import useVisible from "../hooks/ui/useVisible.js";

import PropTypes from "prop-types";
import axiosInstance from "../services/axios/axios.js";

const BooksByGenre = ({ items, loading, isDevice }) => {

  const [ isVisible, setIsVisible ] = useState(false);

  const ref = useRef(null);
  const bookListRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1,
        rootMargin: "150px"
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const imageUrl = items.genre_banner
    ? (items.genre_banner.startsWith("http")
        ? items.genre_banner
        : `${import.meta.env.VITE_BACKEND_URL}${items.genre_banner}`)
    : null;

  const scrollBooks = (direction) => {
    if (bookListRef.current) {
      bookListRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth"
      });
    }
  };

  return <article 
    ref={ref}
    className="overflow-x-auto overflow-y-hidden scroll-smooth py-2 w-full h-[470px]"
    style={{
      backgroundColor: "#FBF8EF",
      backgroundImage: isVisible && imageUrl ? `url(${imageUrl})` : "none",
      backgroundSize: "contain",
      backgroundPosition: "center",
      
    }}
  >
    <h3 className="mx-auto my-2 px-4 py-2 size-fit bg-blando-100 font-Ballet text-center text-bland-shadow text-3xl rounded shadow">{items.genre_name}</h3>
    
    <div className={isDevice ? "flex flex-col-reverse" : ""}>
      <div className="flex justify-end gap-2 p-2 m-2">
        <span
          className="p-2 bg-blando-300 rounded shadow shadow-bland-shadow/20 hover:shadow-md hover:cursor-pointer transition-shadow duration-300 ease-in-out"
          onClick={() => scrollBooks("left")}
        >
          <ArrowIcon direction="left"/>
        </span>
        <span
          className="p-2 bg-blando-300 rounded shadow shadow-bland-shadow/20 hover:shadow-md hover:cursor-pointer transition-shadow duration-300 ease-in-out"
          onClick={() => scrollBooks("right")}
        >
          <ArrowIcon direction="right" />  
        </span>  
      </div>
      
      <ul
        ref={bookListRef}
        className={`relative overflow-x-auto flex items-center
          scrollbar-hidden scroll-smooth 
          gap-4 p-2 sm:p-4 min-h-80 bg-transparent 
          ${ !loading && items.books?.length > 0 ? "backdrop-blur-xs rounded shadow-md" : ""}
        `}
      >
        { 
          items.books?.map(book => (
            <Link key={book.id} to={`/book/${book.slug}`}>
              <SimpleBook book={book} />
            </Link>
          ))
        }
      </ul>
    </div>
    
  </article>
};

const getStatusConfig = (online) => {
  switch (online) {
    case "checking":
      return {
        style: "bg-amber-300",
        spin: "animate-spin-cog-slow",
        label: "CHECKING"
      };

    case "warming":
      return {
        style: "bg-orange-400",
        spin: "animate-spin-cog-slow",
        label: "WARMING ..."
      }

    case "waking":
      return {
        style: "bg-sky-400",
        spin: "animate-spin-cog-medium",
        label: "WAKING..."
      };

    case "offline":
      return {
        style: "bg-rose-500",
        spin: "",
        label: "OFFLINE"
      };

    case "online":
      return {
        style: "bg-emerald-300",
        spin: "animate-spin-cog",
        label: "ONLINE"
      };

    default:
      return {
        style: "bg-gray-300",
        spin: "",
        label: "UNKNOWN"
      };
  }
};

function Home () {
  const { t } = useTranslation();
  const { showMessage } = useMessages();

  const [ isDevice, setIsDevice ] = useState(window.innerWidth < 1024);
  const [ booksByGenre, setBooksByGenre ] = useState([]);
  const [ genres, setGenres ] = useState([]);
  const [ isLoading, setIsLoading ] = useState(false);
  const [ online, setOnline ] = useState("checking");
  // checking / offline / online

  const { style: onlineStyle, spin: cogSpin, label: status } = getStatusConfig(online);

  const { ref: collectRef, isVisible: collectVisible } = useLazyLoad();
  const { ref: recordRef, isVisible: recordVisible } = useLazyLoad();

  const visible = useVisible();

  const genreListRef = useRef(null);
  const timeoutRef = useRef(null);
  const wakingTimeoutRef = useRef(null);
  const longWaitTimeOutRef = useRef(null);

  const scrollGenres = (direction) => {
    if (genreListRef.current) {
      genreListRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth"
      });
    }
  };

  const booksAndGenres = async () => {
    try {
      setIsLoading(true);

      const [newBooksAndGenre, categories] = await Promise.all([
        getBooksByGenre(),
        getCategories({ limit: 10 })
      ]);

      setBooksByGenre(newBooksAndGenre || []);
      setGenres(categories?.genres || []);

    } catch (err) {
      let error;

      if (err.code === "ERR_NETWORK")
        error = t("ERR_NETWORK");
      else {
        const status = err.response?.status;
        
        switch (status) {
          case 401: error = t("ERR_401"); break;
          case 403: error = t("ERR_403"); break;
          case 404: error = t("ERR_404"); break;
          case 429: error = t("ERR_429"); break;
          default: error = t("ERR_DEFAULT");
        }
      }

      showMessage({ type: "warning", message: error });

    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    const delays = [0, 30000, 60000];

    const checkServer = async (attemp = 0) => {
      if (controller.signal.aborted) return;

      try {
        await axiosInstance.get("/health/", {
          signal: controller.signal
        });

        if (!controller.signal.aborted) {
          setOnline(prev => {
            if (prev !== "online") {
              booksAndGenres();
              return "online";
            }
            return prev;
          });
        }

      } catch {
        if (controller.signal.aborted) return;

        if (attemp < delays.length - 1) {
          timeoutRef.current = setTimeout(() => {
            checkServer(attemp + 1);
          }, delays[attemp + 1]);

        } else {
          setOnline("offline");
        }
      }
    };

    wakingTimeoutRef.current = setTimeout(() => {
      setOnline(prev => (prev === "checking" ? "warming" : prev));
    }, 8000);

    longWaitTimeOutRef.current = setTimeout(() => {
      setOnline(prev => (prev === "warming" ? "waking" : prev));
    }, 40000);

    checkServer();

    return () => {
      controller.abort();
      clearTimeout(timeoutRef.current);
      clearTimeout(wakingTimeoutRef.current);
      clearTimeout(longWaitTimeOutRef.current);
    };
  }, []);
  

  useEffect(() => {
    const handleResize = () => {
      setIsDevice(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, [])

  const darkMode = localStorage.getItem("darkMode") === "true";

  const getVideoSrc = (type) => {
    const device = isDevice ? "Mobile" : "Desktop";
    const darkSuffix = darkMode ? "_Dark" : "";
    return `/videos/${device}_${type}${darkSuffix}.mp4`;
  };

  return <>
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

    <article className="flex flex-col md:flex-row items-center gap-5 my-10 p-5 size-fit bg-bland font-Manjari text-center md:text-lg text-bland-shadow/80 md:base_border wrap">
      <WomanWakingUpIcon />  
      <div>
        <p>{t("homeRenderSleep1")}</p>
        <p>{t("homeRenderSleep2")}</p>
        <div className="flex justify-center gap-2 m-2 p-4 bg-amber-500 font-Funnel rounded-md shadow-lg">
          <WarningIcon/>
          <p>
            <Trans i18nKey="homeRenderSleep3">
              If you notice a <strong>warning message or a delay</strong>
            </Trans>
          </p>
        </div>
        
        <p>{t("homeRenderSleep4")}</p>
        <p className="font-semibold underline">{t("homeRenderSleep5")}</p>
        
        <a href="https://dare-server.onrender.com">
          <div 
            className={`relative mx-auto my-5 p-4 size-fit shadow rounded ${onlineStyle} transition-colors duration-500`}>
            <div className={`absolute -top-5 -left-5 ${cogSpin}`}>
              <CogwheelIcon />
            </div>
            
            <p className="p-2 ">DARE IS <span className="online">{status}</span>.</p>
          </div>
        </a> 
      </div>
    </article>

    <article className="my-10 p-5 size-fit bg-bland font-Manjari text-center md:text-lg text-bland-shadow/80 md:base_border wrap">
        
        <h3>{t("homeInspired")}<strong className="text-morpho-100"> Internet Archive & Project Gutenberg</strong></h3>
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

    <section className="flex flex-col items-center gap-5 wrap">
      {
        booksByGenre?.map(i => (
          <BooksByGenre key={i.genre_id} items={i} loading={isLoading} isDevice={isDevice}/>
        ))
      }
    </section>

    <article className="my-10 md:p-4 max-w-full lg:max-w-[940px] xl:max-w-[1140px] 2xl:max-w-[1510px] bg-bland rounded shadow-md wrap">
      <h3 className="m-2 p-2 font-Tangerine text-3xl text-center text-bland-shadow">
        <Trans i18nKey="homeGenres">
          Browse and find new books from your favorite <strong>genres</strong>
        </Trans>
      </h3>
     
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
      
      <ul
        ref={genreListRef}
        className={`relative flex flex-nowrap overflow-x-auto gap-2 p-2 min-h-40 scrollbar-hidden`}
      >
        { isLoading
            ? <Loading />
            : genres.map((genre) => (
                <GenreItem key={genre.id} picture={genre.picture} name={genre.name} slug={genre.slug} />
            ))
        }

        { !isLoading && genres?.length > 0 
            && <Link 
                to="/categories" 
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
          <video
            ref={collectRef} 
            muted 
            loop 
            playsInline
            preload="none"
            autoPlay={collectVisible}
            className="p-2 bg-blando-100 rounded shadow"
          >
            { collectVisible && (
              <source src={getVideoSrc("Collect")} />
            )}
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
          <video
            ref={recordRef} 
            muted 
            loop 
            playsInline
            preload="none"
            autoPlay={recordVisible}
            className="p-2 bg-blando-100 rounded shadow"
          >
            { recordVisible && (
              <source src={getVideoSrc("Record")} />
            )}
          </video>
        </div>
      </article>
      <p className="p-2 m-2 bg-blando-100 font-Manjari font-bold text-sm text-center text-bland-shadow rounded shadow">
        {t("featureException")}
      </p>
    </section>

    <Link
      to="/thanks"
      className={`fixed bottom-5 right-5 z-20 flex size-12 
      bg-radial from-emerald-500 via-emerald-400 to-emerald-300 rounded-full shadow
      hover:scale-105 ${visible ? "translate-y-0" : "translate-y-20"}
      transition-transform duration-300 ease-in-out`}
    >
      <OrigamiHeartIcon />
    </Link>
</>
  
};

export default Home;

BooksByGenre.propTypes = {
  items: PropTypes.object.isRequired,
  loading: PropTypes.bool,
  isDevice: PropTypes.bool
};
