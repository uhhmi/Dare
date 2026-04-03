import axiosInstance from "./axios/axios";

const getCategories = ({ limit = 0 } = {}) => {

  return axiosInstance.get(`/book/categories/`, {
    params: limit ? { limit } : {}
  })
    .then(response => {
      const data = response.data;
      
      return {
        genres: data.genres || [],
        themes: data.themes || [],
        formats: data.formats || []
      };
    })
    .catch(err => {
      return Promise.reject(err);
    });
};

export default getCategories;
