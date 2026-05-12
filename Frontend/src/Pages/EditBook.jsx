import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Spinner from "../components/spinner.jsx";

const EditBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);

    axios
      .get(`http://localhost:5000/books/${id}`)
      .then((response) => {
        setTitle(response.data.title);
        setAuthor(response.data.author);
        setPublishYear(response.data.publishYear);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  const handleEditBook = () => {
    setLoading(true);

    axios
      .put(`http://localhost:5000/books/${id}`, {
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
          <h1 className="text-3xl font-bold text-gray-800">Edit Book</h1>
          <Link to="/" className="rounded-lg bg-gray-700 px-4 py-2 text-white">
            Back
          </Link>
        </div>

        {loading ? (
          <Spinner />
        ) : (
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
              onClick={handleEditBook}
              className="rounded-lg bg-green-600 px-4 py-2 text-white"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditBook;
