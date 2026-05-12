import { Routes, Route } from "react-router-dom";
import HomeBook from "./components/HomeBook.jsx";

const CreateBook = () => <div>Create Book</div>;
const ShowBook = () => <div>Show Book</div>;
const EditBook = () => <div>Edit Book</div>;
const DeleteBook = () => <div>Delete Book</div>;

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


export default App
