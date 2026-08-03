import axiosInstance from "./axios/axios.js";

async function getBook ({ book }) {
  if (!book) throw new Error("not slug passed")

  try {
    const res = await axiosInstance.get(`/book/${book}/`);
    const bookData = res?.data;
    return {
      book: {
        id: bookData.id,
        cover: bookData.cover,
        title: bookData.title,
        slug: bookData.slug,
        excerpt: bookData.excerpt,
        book: bookData.book,
        edition: bookData.edition,
        release: bookData.release,
        is_collected: bookData.is_collected
      },
      author : {
        name: bookData.author.name,
        slug: bookData.author.slug
      },
      language : {
        language: bookData.language.language,
        slug: bookData.language.slug
      },
      format: {
        name: bookData.format.name,
        name_es: bookData.format.name_es,
        slug: bookData.format.slug
      },
      main_genre: {
        name: bookData.main_genre.name,
        name_es: bookData.main_genre.name_es,
        slug: bookData.main_genre.slug
      },
      genres: bookData.genres,
      themes: bookData.themes
    }
  } catch (err) {
    throw new Error(err);
  }
}

export default getBook;
