import { Routes, Route } from "react-router-dom";
import HomeBook from "./Pages/HomeBook.jsx";
import CreateBook from "./Pages/createBook.jsx";
import ShowBook from "./Pages/ShowBook.jsx";
import EditBook from "./Pages/EditBook.jsx";
import DeleteBook from "./Pages/deleteBook.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeBook />} />
      <Route path="/books/create" element={<CreateBook />} />
      <Route path="/books/details/:id" element={<ShowBook />} />
      <Route path="/books/edit/:id" element={<EditBook />} />
      <Route path="/books/delete/:id" element={<DeleteBook />} />
    </Routes>
  );
};


export default App;
