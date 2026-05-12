import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from "../components/spinner.jsx";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    axios
      .get("http://localhost:5000/books")
      .then((response) => {
        setBooks(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Book Store</h1>

          <a
            href="/books/create"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Book
          </a>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {books.length === 0 ? (
              <p className="text-gray-600">No books found.</p>
            ) : (
              books.map((book) => (
                <div
                  key={book._id}
                  className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition"
                >
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {book.title}
                  </h2>

                  <p className="text-gray-600 mb-1">
                    <span className="font-medium">Author:</span> {book.author}
                  </p>

                  <p className="text-gray-600 mb-4">
                    <span className="font-medium">Publish Year:</span>{" "}
                    {book.publishYear}
                  </p>

                  <div className="flex gap-3">
                    <a
                      href={`/books/details/${book._id}`}
                      className="text-blue-600 hover:underline"
                    >
                      Details
                    </a>

                    <a
                      href={`/books/edit/${book._id}`}
                      className="text-green-600 hover:underline"
                    >
                      Edit
                    </a>

                    <a
                      href={`/books/delete/${book._id}`}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
