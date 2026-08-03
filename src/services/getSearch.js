import axiosInstance from "../services/axios/axios.js";

const getSearch = async ({ search }) => {
  if (!search) return [];

  try {
    const res = await axiosInstance.get(`/book/search/`, {
      params: { search }
    });

    const data = res.data;

    return data?.map(item => {
      switch (item.type) {
        case "book":
          return {
            id: item.id,
            type: item.type,
            rank: item.rank,
            searchRank: item.search_rank,
            title: item.title,
            cover: item.cover,
            release: item.release,
            release_date: item.release_date,
            slug: item.slug,
            author: item.author.name,
          };

        case "author":
          return {
            id: item.id,
            type: item.type,
            rank: item.rank,
            searchRank: item.search_rank,
            name: item.name,
            slug: item.slug,
            picture: item.picture,
            birth_date: item.birth_date,
            death_date: item.death_date,
            nationality: item.nationality,
          };

        case "genre":
          return {
            id: item.id,
            type: item.type,
            rank: item.rank,
            searchRank: item.search_rank,
            name: item.name,
            name_es: item.name_es,
            slug: item.slug,
            is_active: item.is_active,
            picture: item.picture,
          };

        default:
          return null;
      }
    }).filter(Boolean); // .filter(item => item !== null)
  } catch (err) {
    throw err.response?.data || err;
  }
};

export default getSearch;
