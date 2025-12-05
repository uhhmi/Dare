import axiosInstance from "./axios/axios.js";
import qs from "qs";

const paramBuilders = {
  search: (search, simple) => ({ search, simple }),
  genre: (search, simple) => ({ genre: Array.isArray(search) ? search : [search], simple }),
  author: (search, simple) => ({ author: search, simple }),
};

const getItems = async ({ search, queryName = "search", simple = true } = {}) => {
  if (!search) return { books: [], authors: [], genres: [] };

  const buildParams = paramBuilders[queryName] || paramBuilders.search;
  const params = buildParams(search, simple);

  try {
    const res = await axiosInstance.get(`book/items/`, {
      params,
      paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
    });

    const items = res.data;

    if (simple) {
      return {
        books: (items.books ?? []).map(book => ({
          id: book.id,
          title: book.title,
          cover: book.cover,
          release: book.release,
          slug: book.slug,
          language: book.language.language,
          genres: book.genres,
          author: book.author,
          is_collected: book.is_collected,
        })),
        authors: [],
        genres: [],
      };
    }

    return {
      books: (items.books ?? []).map(book => ({
        id: book.id,
        title: book.title,
        cover: book.cover,
        release: book.release,
        slug: book.slug,
        author: book.author,
      })),
      authors: (items.authors ?? []).map(author => ({
        id: author.id,
        name: author.author,
        slug: author.slug,
        picture: author.picture,
        birth_date: author.birth_date,
        death_date: author.death_date,
      })),
      genres: (items.genres ?? []).map(genre => ({
        id: genre.id,
        name: genre.name,
        slug: genre.slug,
        picture: genre.picture,
        is_active: genre.is_active,
      })),
    };

  } catch (err) {
    throw new Error("Error getting items. " + err.message);
  }
};

export default getItems;
