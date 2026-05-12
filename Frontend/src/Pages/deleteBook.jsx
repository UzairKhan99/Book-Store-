import axios from "axios";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const handleDeleteBook = () => {
    setLoading(true);

    axios
      .delete(`http://localhost:5000/books/${id}`)
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow-md">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Delete Book</h1>
          <Link to="/" className="rounded-lg bg-gray-700 px-4 py-2 text-white">
            Back
          </Link>
        </div>

        <p className="mb-6 text-gray-700">
          Are you sure you want to delete this book?
        </p>

        <button
          type="button"
          onClick={handleDeleteBook}
          disabled={loading}
          className="rounded-lg bg-red-600 px-4 py-2 text-white disabled:opacity-60"
        >
          {loading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
};

export default DeleteBook;
