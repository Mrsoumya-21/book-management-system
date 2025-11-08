import axios from "axios";

const DeleteBook = async (id, onDeleted) => {
  if (window.confirm("Are you sure you want to delete this book?")) {
    await axios.delete(`http://localhost:5000/api/book/${id}`);

    // ✅ Remove from localStorage immediately
    const existingBooks = JSON.parse(localStorage.getItem("books")) || [];
    const updatedBooks = existingBooks.filter((book) => book.id !== id);
    localStorage.setItem("books", JSON.stringify(updatedBooks));

    onDeleted();
  }
};

export default DeleteBook;
