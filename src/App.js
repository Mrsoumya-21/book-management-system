import React, { useState } from "react";
import PostBook from "./components/PostBook";
import GetBooks from "./components/GetBooks";
import DeleteBook from "./components/DeleteBook";
import PutBook from "./components/PutBook";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [editingBook, setEditingBook] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const refreshBooks = () => setRefreshKey((prev) => prev + 1);

  const handleDelete = async (id) => {
    await DeleteBook(id, refreshBooks);
  };

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        <h1 className="text-center mb-5 fw-bold text-dark">
          <i className="bi bi-journal-richtext text-primary me-2"></i>
          Book Management System
        </h1>

        {editingBook ? (
          <PutBook
            book={editingBook}
            onUpdated={() => {
              setEditingBook(null);
              refreshBooks();
            }}
            onCancel={() => setEditingBook(null)}
          />
        ) : (
          <PostBook onBookAdded={refreshBooks} />
        )}

        <GetBooks
          key={refreshKey}
          onEdit={(book) => setEditingBook(book)}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
