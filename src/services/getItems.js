import axiosInstance from "./axios/axios.js";
import qs from "qs";


const paramBuilders = {
  title: (search) => ({ title: search }),
  category: (search) => ({ category: Array.isArray(search) ? search : [search] }),
  author: (search) => ({ author: search }),
  // Add more queryName options here as needed
};

const getItems = async ({ search, queryName = "title" } = {}) => {
  if (!search) return [];

  const buildParams = paramBuilders[queryName] || paramBuilders.title;
  const params = buildParams(search);

  try {
    const res = await axiosInstance.get(`book/items/`, {
      params,
      paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
    });
    const items = res.data;

    return items?.map(item => ({
      id: item.id,
      title: item.title,
      cover: item.cover,
      release: item.release,
      slug: item.slug,
      language: item.language.language,
      categories: item.categories,
      author: item.author,
      is_collected: item.is_collected
    }));
  } catch (err) {
    throw new Error("Error getting items. " + err.message);
  }
};

export default getItems;
