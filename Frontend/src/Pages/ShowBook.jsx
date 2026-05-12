import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Spinner from "../components/spinner.jsx";

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);

  const { id } = useParams();

  useEffect(() => {
    setLoading(true);

    axios
      .get(`http://localhost:5000/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Book Details</h1>

          <Link
            to="/"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Back
          </Link>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="space-y-4">
            <div>
              <span className="font-semibold text-gray-700">ID:</span>
              <p className="text-gray-600">{book._id}</p>
            </div>

            <div>
              <span className="font-semibold text-gray-700">Title:</span>
              <p className="text-gray-600">{book.title}</p>
            </div>

            <div>
              <span className="font-semibold text-gray-700">Author:</span>
              <p className="text-gray-600">{book.author}</p>
            </div>

            <div>
              <span className="font-semibold text-gray-700">Publish Year:</span>
              <p className="text-gray-600">{book.publishYear}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowBook;
