import axiosInstance from "./axios/axios.js";
import qs from "qs";

const paramBuilders = {
  search: (search) => ({ search }),
  genre: (search) => ({ genre: Array.isArray(search) ? search : [search] }),
  author: (search) => ({ author: search,}),
};

const getDetailItems = async ({ search, queryName = "search" } = {}) => {
  if (!search) return { books: [], authors: [], genres: [] };

  const buildParams = paramBuilders[queryName] || paramBuilders.search;
  const params = buildParams(search);

  try {
    const res = await axiosInstance.get(`/book/items_detail/`, {
      params,
      paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
    });

    const items = res.data;
    return {
      books: (items.books ?? []).map(book => ({
        id: book.id,
        title: book.title,
        cover: book.cover,
        release: book.release,
        slug: book.slug,
        language: book.language.language,
        main_genre: book.main_genre,
        genres: book.genres,
        author: {
          id: book.author.id,
          name: book.author.name,
          slug: book.author.slug
        },
        is_collected: book.is_collected,
      })),
      authors: [],
      genres: [],
    };
  } catch (err) {
    throw new Error(err);
  }
};

export default getDetailItems;
