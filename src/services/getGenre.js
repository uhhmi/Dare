import axiosInstance from "./axios/axios.js"

export const getGenres = ({ limit = 0 } = {}) => {
  return axiosInstance.get(`book/genres/${limit}/`)
    .then(response => {
      if (!Array.isArray(response.data)) {
        throw new Error("Expected an array of genres");
      }
      return response.data;
    })
    .then(data => {
      return data.map(cat => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        picture: cat.picture,
        banner: cat.banner
      }));
    })
    .catch(err => {
      console.error("Error fetching data", err);
      return Promise.reject(err)
    });
};

export const getGenre = ({ genre }) => {
  return axiosInstance.get(`book/genre/${genre}`)
    .then(response => {
      if (!response.data || typeof response.data !== 'object') {
        throw new Error("Expected a single genre object");
      }
      return response.data;
    }).then(data => {
      return {
        id: data.id,
        name: data.name,
        slug: data.slug,
        picture: data.picture,
        banner: data.banner
      }
    })
    .catch(err => {
      console.error("Error fetching data", err);
      return Promise.reject(err)
    });
};
