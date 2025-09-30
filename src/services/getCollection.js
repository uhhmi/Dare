import axiosInstance from "./axios/axios.js";

const getCollection = () => {
  return axiosInstance.get("book/collection")
    .then(response => {
      if (!Array.isArray(response.data)) {
        throw new Error("Expected an array of items");
      }
      return response.data
    })
    .then(res => {
      return res.map(data => ({
        id: data.id,
        title: data.book.title,
        cover: data.book.cover,
        release: data.book.release,
        author: data.book.author.author
      }));
    })
    .catch(err => {
      console.log(err, "Something happens in collection")
    });
};

export default getCollection;
