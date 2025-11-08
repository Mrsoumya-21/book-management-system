import React, { useEffect, useState } from "react";
import axios from "axios";

const GetBooks = ({ onEdit, onDelete }) => {
  const [books, setBooks] = useState(() => {
    // ✅ Load books from localStorage initially
    const savedBooks = localStorage.getItem("books");
    return savedBooks ? JSON.parse(savedBooks) : [];
  });

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
      // ✅ Save data to localStorage for persistence
      localStorage.setItem("books", JSON.stringify(res.data));
    } catch (err) {
      console.error("❌ Error fetching books:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold text-primary mb-4">
        <i className="bi bi-journal-bookmark me-2"></i>All Books
      </h2>

      <div className="row g-4">
        {books.length === 0 ? (
          <p className="text-muted text-center fst-italic">No books found.</p>
        ) : (
          books.map((book) => (
            <div key={book.id} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 className="card-title text-dark fw-semibold">{book.name}</h5>
                    <p className="card-text text-secondary fst-italic">
                      {book.description}
                    </p>
                  </div>
                  <div className="d-flex justify-content-between mt-3">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => onEdit(book)}
                    >
                      <i className="bi bi-pencil me-1"></i>Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => {
                        onDelete(book.id);
                        // ✅ Remove from localStorage immediately
                        const updatedBooks = books.filter((b) => b.id !== book.id);
                        setBooks(updatedBooks);
                        localStorage.setItem("books", JSON.stringify(updatedBooks));
                      }}
                    >
                      <i className="bi bi-trash me-1"></i>Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GetBooks;
