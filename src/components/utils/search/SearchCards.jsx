import { Link } from "react-router-dom";

import PropTypes from "prop-types";

export const BookCard = ({ title, author, cover, slug, release_date }) => {
  return (
    <li>
      <Link to={`/book/${slug}`} className="flex gap-2 m-2 p-2 rounded-md hover:bg-bland-shadow/10">
        <img src={cover} alt={`Image for ${title || "Image"}`} className="w-14 h-16 rounded"/>
        <div className="flex flex-col items-start">
          <h4 className="truncate">{title}</h4>
          <em className="text-neutral-500">{author}</em>
          <em className="text-neutral-500 truncate">{release_date}</em>
        </div>
      </Link>
    </li>
  )
};

export const AuthorCard = ({ name, nationality, birth_date, death_date, picture, slug }) => {
  return (
    <li>
      <Link to={`/author/${slug}`} className="flex gap-2 m-2 p-2 rounded-md hover:bg-bland-shadow/10">
        <img src={picture} alt={`Image for ${name || "Image"}`} className="w-14 h-16 rounded"/>
        <div className="flex flex-col items-start">
          <h4>{name}</h4>
          <em className="text-neutral-500">{nationality}</em>
          <em className="text-neutral-500 truncate">{`${birth_date} - ${death_date}`}</em>
        </div>
      </Link>
    </li>
  )
};

export const CategoryCard = ({ name, description, picture, slug }) => {
  return (
    <li>
      <Link to={`/category/${slug}`} className="flex gap-2 m-2 p-2 rounded-md hover:bg-bland-shadow/10">
        <img src={picture} alt={`Image for ${name || "Image"}`} className="size-14 rounded"/>
        <div className="flex flex-col items-start">
          <h4>{name}</h4>
          <em className="text-neutral-500 line-clamp-2">{description}</em>
        </div>
      </Link>
    </li>
  )
};

BookCard.propTypes = {
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  cover: PropTypes.string,
  slug: PropTypes.string.isRequired,
  release_date: PropTypes.string
};

AuthorCard.propTypes = {
  name: PropTypes.string.isRequired,
  nationality: PropTypes.string,
  birth_date: PropTypes.string,
  death_date: PropTypes.string,
  picture: PropTypes.string,
  slug: PropTypes.string.isRequired
};

CategoryCard.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string,
  picture: PropTypes.string,
  slug: PropTypes.string.isRequired
};