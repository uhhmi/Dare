import axiosInstance from "./axios/axios";

const STATIC_CATEGORIES = {
  SCI_FI: "science-fiction",
  FABLE: "fable",
  UNCATEGORIZED: "uncategorized"
};

async function getBooksByCategory () {
  try {
    const responses = await Promise.all([
      axiosInstance.get(`book/list/${STATIC_CATEGORIES.SCI_FI}/`),
      axiosInstance.get(`book/list/${STATIC_CATEGORIES.FABLE}/`),
      axiosInstance.get(`book/list/${STATIC_CATEGORIES.UNCATEGORIZED}/`)
    ]);

    const transformBooks = (books) => 
      books.map(book => ({
        id: book.id,
        title: book.title,
        cover: book.cover,
        release: book.release,
        slug: book.slug,
        author: book.author?.author, // Optional chaining in case `author` is missing
    }));
    return {
      sciFi: transformBooks(responses[0].data),
      fable: transformBooks(responses[1].data),
      uncategorized: transformBooks(responses[2].data)
    }
  } catch (err) {
      if (err.code === "ERR_NETWORK") window.location.reload;
      console.error('Error fetching category lists:');
      throw err;
  };
};

export default getBooksByCategory;
