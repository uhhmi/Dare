import axiosInstance from "./axios/axios.js";

const getItems = async ({ search }) => {
  if (!search) return { books: [], authors: [], genres: [] };

  try {
    const res = await axiosInstance.get(`/book/items`, {
      params: { search }
    });

    const items = res.data;

    return {
      books: (items.books ?? []).map(book => ({
        id: book.id,
        title: book.title,
        cover: book.cover,
        release: book.release,
        slug: book.slug,
        author: {
          id: book.author.id,
          name: book.author.name,
          slug: book.author.slug
        },
      })),
      authors: (items.authors ?? []).map(author => ({
        id: author.id,
        name: author.name,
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
        // could have access to banner or description 
        // but for this request purpose are not neccesary
        is_active: genre.is_active,
      })),
    };

  } catch (err) {
    throw err.response?.data || err;
  }
};

export default getItems;
