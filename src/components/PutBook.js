import React, { useState } from "react";
import axios from "axios";

const PutBook = ({ book, onUpdated, onCancel }) => {
  const [name, setName] = useState(book.name);
  const [description, setDescription] = useState(book.description);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let formErrors = {};

    if (!name.trim()) {
      formErrors.name = "Book name is required.";
    } else if (name.length < 3) {
      formErrors.name = "Book name must be at least 3 characters.";
    }

    if (!description.trim()) {
      formErrors.description = "Description is required.";
    } else if (description.length < 5) {
      formErrors.description = "Description must be at least 5 characters.";
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await axios.put(`http://localhost:5000/api/book/${book.id}`, {
        name,
        description,
      });
      onUpdated();
    } catch (err) {
      console.error("❌ Error updating book:", err);
    }
  };

  return (
    <div className="container my-4">
      <div className="card shadow border-0 mx-auto" style={{ maxWidth: "700px" }}>
        <div className="card-body">
          <h2 className="fw-bold text-center text-success mb-4">
            ✏️ Edit Book
          </h2>

          <form className="row g-3 justify-content-center" onSubmit={handleUpdate} noValidate>
            <div className="col-md-5">
              <input
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : name ? "is-valid" : ""}`}
                placeholder="Book name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            <div className="col-md-5">
              <input
                type="text"
                className={`form-control ${errors.description ? "is-invalid" : description ? "is-valid" : ""}`}
                placeholder="Book description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>

            <div className="col-12 d-flex justify-content-center gap-3">
              <button type="submit" className="btn btn-success px-4 fw-semibold">
                <i className="bi bi-save me-2"></i> Update
              </button>

              <button
                type="button"
                className="btn btn-secondary px-4 fw-semibold"
                onClick={onCancel}
              >
                <i className="bi bi-x-circle me-2"></i> Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PutBook;
