import { Link } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { DataRow, CategoryDataRow } from "./utils/Rows.jsx";
import { PdfIcon, BookIcon, CollectIcon } from "../components/utils/icons/UIcons.jsx";

import axiosInstance from "../services/axios/axios.js";

import PropTypes from "prop-types";

const BookComponent = ({ data, isAuthenticated }) => {

  const { t } = useTranslation();
  const [ isCollected, setIsCollected ] = useState(data.book.is_collected);

  const toggleCollect = ({ isCollected: currentStatus, itemId }) => {

    const newStatus = !currentStatus;
    setIsCollected(newStatus);

    if (!currentStatus) {
      axiosInstance.post("/book/collect/", {
        book_id: itemId,
      }).then(() => {
        setIsCollected(true);
      }).catch(() => {
        setIsCollected(currentStatus);
      });
    } else {
      axiosInstance.delete(`/book/collect/${itemId}/delete/`)
        .then(() => {
          setIsCollected(false);
        }).catch(() => {
          setIsCollected(currentStatus);
        });
    }
  };

  return <article className="grid lg:grid-cols-[auto_1fr] lg:grid-rows-2 gap-5 md:p-5 wrap">
    <img 
      src={data.book.cover} 
      alt={`Book Cover for: ${data.book.title}`} 
      className="mx-auto my-5 lg:m-5 p-5 w-xs md:w-sm rounded-md lg:row-start-1 lg:col-start-1"
    />
    
    <div className="flex gap-2 mx-auto size-fit lg:row-start-2 lg:col-start-1">
      <a href={data.book.book} className="p-2 bg-bland shadow rounded">
        <PdfIcon />
      </a>
      <Link to={`/reader/${data.book.slug}`} className="p-2 bg-bland shadow rounded">
        <BookIcon />
      </Link>
      {isAuthenticated && (
        <span
          onClick={() => toggleCollect({isCollected, itemId: data.book.id})}
          className="bg-bland px-3 py-2 shadow rounded hover:cursor-pointer"
        >
          <CollectIcon className="scale-125 mt-1" isCollected={isCollected}/>
        </span>
      )} 
    </div>

    <div className="lg:flex lg:items-center lg:size-full lg:row-start-1 lg:col-start-2">
      <div className="m-5 p-5 bg-bland dark:text-gray-300 rounded-md shadow-md base_border">
        <h1 className="my-2 py-2 font-Funnel text-center lg:text-start text-xl md:text-2xl lg:text-3xl text-bland-shadow">{data.book.title}</h1>
        <p className="font-Montserrat lg:ml-5 ">
          {data.book.excerpt}
        </p>
      </div>
    </div>

    <div className="m-5 overflow-x-auto">
      <table className="lg:row-start-2 lg:col-start-2 w-full min-w-xs max-w-full bg-bland dark:text-gray-300 rounded base_border">
        <tbody>  
          <DataRow headData={t("title")} data={data.book.title} />
          <DataRow headData={t("author")} data={data.author.name} slug={data.author.slug} type="author" />
          <DataRow headData={t("release")} data={data.book.release} />
          <DataRow headData={t("edition")} data={data.book.edition} />
          <DataRow headData={t("language")} data={data.language.language} />
          <DataRow headData={t("format")} data={data.format.name} slug={data.format.slug} type="category" /> 
          <CategoryDataRow headData={t("genres")} main_category={data.main_genre} data={data.genres} />
          <CategoryDataRow headData={t("themes")} data={data.themes} />
        </tbody>
      </table>
    </div>
  </article>
};

export default BookComponent;

BookComponent.propTypes = {
  data: PropTypes.object.isRequired,
  isAuthenticated: PropTypes.bool
};
