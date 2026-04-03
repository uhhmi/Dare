import axiosInstance from "./axios/axios.js"

const getCategory = ({ category }) => {
  return axiosInstance.get(`/book/category/${category}`)
    .then(response => {
      if (!response.data || typeof response.data !== 'object') {
        throw new Error("Expected a single category object");
      }
      return response.data;
    }).then(data => {
      return {
        id: data.id,
        name: data.name,
        slug: data.slug,
        is_active: data.is_active,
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
        // parent and related_genres will later be included for a better ui
        // when implementing remember themes and formats do not have those.
      }
    })
    .catch(err => {
      return Promise.reject(err);
    });
};

export default getCategory;
