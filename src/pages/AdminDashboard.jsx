import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    if (user?.role === "admin") fetchBooks();
  }, [user]);

  const fetchBooks = async () => {
    try {
      const { data } = await API.get("/books");
      setBooks(data);
    } catch (error) {
      toast.error("Failed to load books");
    }
  };

  const deleteBook = async (id) => {
    try {
      await API.delete(`/books/${id}`);
      toast.success("Book deleted successfully");
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  if (!user || user.role !== "admin") {
    return <h2 className="text-center mt-5">Access Denied</h2>;
  }

  return (
    <div className="container mt-4">
      <h2>📚 Admin Dashboard</h2>

      <table className="table mt-3">
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id}>
              <td>{book.title}</td>
              <td>₹{book.price}</td>
              <td>{book.stock}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteBook(book._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
