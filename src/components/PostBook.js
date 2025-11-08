import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const PostBook = ({ onBookAdded }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, "Must be at least 3 characters")
        .required("Book name is required"),
      description: Yup.string()
        .min(5, "Must be at least 5 characters")
        .required("Description is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      alert("✅ Book added successfully!");
      resetForm();
      onBookAdded();
    },
  });

  return (
    <div className="container my-4">
      <form className="row g-3 justify-content-center" onSubmit={formik.handleSubmit}>
        <div className="col-md-4">
          <input
            type="text"
            className={`form-control ${formik.touched.name && formik.errors.name
                ? "is-invalid"
                : formik.touched.name
                  ? "is-valid"
                  : ""
              }`}
            name="name"
            placeholder="Book name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
          />
          {formik.touched.name && formik.errors.name && (
            <div className="invalid-feedback">{formik.errors.name}</div>
          )}
        </div>

        <div className="col-md-4">
          <input
            type="text"
            className={`form-control ${formik.touched.description && formik.errors.description
                ? "is-invalid"
                : formik.touched.description
                  ? "is-valid"
                  : ""
              }`}
            name="description"
            placeholder="Book description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.description}
          />
          {formik.touched.description && formik.errors.description && (
            <div className="invalid-feedback">{formik.errors.description}</div>
          )}
        </div>

        <div className="col-md-2 d-flex justify-content-center">
          <button type="submit" className="btn btn-primary w-100 fw-semibold">
            <i className="bi bi-plus-circle me-1"></i> Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostBook;
