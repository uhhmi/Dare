import axiosInstance from "./axios/axios.js"

export const getGenres = ({ limit = 0 } = {}) => {
  return axiosInstance.get(`/book/genres/${limit}/`)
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
        description: cat.description,
        slug: cat.slug,
        picture: cat.picture,
        banner: cat.banner
      }));
    })
    .catch(err => {
      return Promise.reject(err);
    });
};

export const getGenre = ({ genre }) => {
  return axiosInstance.get(`/book/genre/${genre}`)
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
        picture_title: data.picture_title,
        picture_author: data.picture_author,
        picture_source: data.picture_source,
        picture_license: data.picture_license,
        picture_license_url: data.picture_license_url,
        picture_extra_data: data.picture_extra_data,
        banner: data.banner,
        banner_title: data.banner_title,
        banner_author: data.banner_author,
        banner_source: data.banner_source,
        banner_license: data.banner_license,
        banner_license_url: data.banner_license_url,
        banner_extra_data: data.banner_extra_data
      }
    })
    .catch(err => {
      return Promise.reject(err);
    });
};
