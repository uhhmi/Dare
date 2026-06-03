import axiosInstance from "../axios/axios";

const getCategoryBooks = async ({ category }) => {
  if (!category) return [];

  try {
    const res = await axiosInstance.get(`/book/category-books/${category}/`);
    const books = res.data;
    
    return books?.map(book => ({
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
    }));
  } catch (err) {
    console.error("Error fetching category books:", err);
    throw err.response?.data || err;
  }
};

export default getCategoryBooks;
