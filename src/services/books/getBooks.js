import axiosInstance from "../axios/axios.js";

const getBooks = async ({ search }) => {
  if (!search) return [];

  try {
    const res = await axiosInstance.get(`/book/items/`, { // to change
      params: { search }
    });

    const books = res.data;

    return books?.map(book => ({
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
      is_collected: book.is_collected,
      }))
      
  } catch (err) {
    throw err.response?.data || err;
  }
};

export default getBooks;
