import axiosInstance from "./axios/axios.js"

const getRecords = () => {
  return axiosInstance.get("comments/")
    .then(response => {
      if (!Array.isArray(response.data)) {
        throw new Error("Expected an array of records");
      }
      return response.data
    })
    .then(res => {
      return res.map(record => ({
        id: record.id,
        title: record.title,
        subtitle: record.subtitle,
        pin: record.pin,
        paragraph: record.paragraph,
        author: record.author.email,
        collected_book_id: record.book.id,
        book_title: record.book.book.title,
        book_cover: record.book.book.cover,
        book_author: record.book.book.author.author
      }));
    })
    .catch(err => {
      console.log(err, "Something happens, at bottom level.")
    });
};

export default getRecords;
