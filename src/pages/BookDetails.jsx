import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const { data } = await API.get(`/books/${id}`);
      setBook(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddToCart = () => {
    addToCart(book);
    toast.success("Added to cart!");
  };

  if (!book)
    return (
      <div className="text-center mt-5">
        <h3>Loading book details...</h3>
      </div>
    );

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="container" style={{ maxWidth: "900px" }}>
        <div className="card shadow-lg border-0">
          <div className="row g-0">
            {/* Book Image */}
            <div className="col-md-5 d-flex align-items-center justify-content-center bg-white p-4">
              <img
                src={book.imageUrl || "https://via.placeholder.com/250x350?text=Book"}
                alt={book.title}
                className="img-fluid rounded"
                style={{ maxHeight: "350px" }}
              />
            </div>

            {/* Book Details */}
            <div className="col-md-7">
              <div className="card-body p-4">
                <h2 className="fw-bold">{book.title}</h2>

                <p className="text-muted mb-1">
                  <strong>Author:</strong> {book.author}
                </p>

                <p className="text-muted mb-1">
                  <strong>Genre:</strong> {book.genre}
                </p>

                <p className="text-muted mb-1">
                  <strong>ISBN:</strong> {book.isbn || "N/A"}
                </p>

                <p className="text-muted mb-1">
                  <strong>Stock:</strong>{" "}
                  {book.stock > 0 ? (
                    <span className="text-success">In Stock</span>
                  ) : (
                    <span className="text-danger">Out of Stock</span>
                  )}
                </p>

                <p className="mt-3">{book.description}</p>

                <h3 className="text-success fw-bold mt-3">₹{book.price}</h3>

                <div className="mt-4">
                  <button
                    className="btn btn-primary px-4"
                    onClick={handleAddToCart}
                    disabled={book.stock === 0}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-4 text-muted">
          <p>📚 Discover more books and expand your knowledge!</p>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
