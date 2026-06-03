import { Link } from "react-router-dom";

export const BookCard = ({ title, author, cover, slug }) => {
  return (
    <li>
      <Link to={`/book/${slug}`} className="flex gap-2 m-2 p-2 rounded-md hover:bg-bland-shadow/10">
        <img src={cover} alt={`Image for ${title || "Image"}`} className="size-14 rounded"/>
        <div className="flex flex-col items-start">
          <h4>{title}</h4>
          <em className="text-neutral-500">{author}</em>
        </div>
      </Link>
    </li>
  )
};

export const AuthorCard = ({ name, nationality, birth_date, death_date, picture, slug }) => {
  return (
    <li>
      <Link to={`/author/${slug}`} className="flex gap-2 m-2 p-2 rounded-md hover:bg-bland-shadow/10">
        <img src={picture} alt={`Image for ${name || "Image"}`} className="size-14 rounded"/>
        <div className="flex flex-col items-start">
          <h4>{name}</h4>
          <em className="text-neutral-500">{nationality}</em>
          <em className="text-neutral-500">{`${birth_date} - ${death_date}`}</em>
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
          <em className="text-neutral-500">{description}</em>
        </div>
      </Link>
    </li>
  )
};
