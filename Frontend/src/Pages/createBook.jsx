import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CreateBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSaveBook = () => {
    setLoading(true);
  axios
    .post("http://localhost:5000/books", {
      title,
      author,
      publishYear: Number(publishYear),
    })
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
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow-md">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Create Book</h1>
          <Link to="/" className="rounded-lg bg-gray-700 px-4 py-2 text-white">
            Back
          </Link>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block font-medium text-gray-700">Title</span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </label>

          <label className="block">
            <span className="mb-1 block font-medium text-gray-700">Author</span>
            <input
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </label>

          <label className="block">
            <span className="mb-1 block font-medium text-gray-700">
              Publish Year
            </span>
            <input
              type="number"
              value={publishYear}
              onChange={(event) => setPublishYear(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </label>

          <button
            type="button"
            onClick={handleSaveBook}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateBook;
