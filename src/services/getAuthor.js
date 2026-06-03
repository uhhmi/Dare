import axiosInstance from "./axios/axios.js"

const getAuthor = ({ author }) => {
  return axiosInstance.get(`/book/author/${author}/`)
    .then(res => {
      if (res.status !== 200) {
        throw new Error("Request has not been successful");
      }
      return res?.data;
    })
    .then(data => {

      return {
        id: data.id,
        name: data.name,
        slug: data.slug,
        context: data.context,
        picture: data.picture,
        born: data.birth_date,
        died: data.death_date,
        nationality: data.nationality,
        genres: data.notable_genres,
        themes: data.notable_themes
      }
    })
    .catch((err) => {
      throw new Error(err);
    });
};

export default getAuthor;
