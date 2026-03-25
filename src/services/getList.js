import axiosInstance from "./axios/axios";

async function getBooksByGenre () {
  try {
    const response = await axiosInstance.get("/book/list/");
    const data = response?.data;
    return data?.map(i => ({
      genre_id: i.genre_id,
      genre_name: i.genre_name,
      genre_picture: i.genre_picture,
      books: i.books
    }))
  } catch (err) {
      if (err.code === "ERR_NETWORK") window.location.reload;
      throw new Error(err);
  };
};

export default getBooksByGenre;
