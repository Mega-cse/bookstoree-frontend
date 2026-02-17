import { useEffect, useState } from "react";
import API from "../services/api";
import BookCard from "../components/BookCard";
import Footer from "./Footer";

function Home() {
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 8;

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await API.get("/books");
        setBooks(response.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, []);

  // Pagination Logic
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = books.slice(indexOfFirstBook, indexOfLastBook);

  const nextPage = () => setCurrentPage((prev) => prev + 1);
  const prevPage = () =>
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));

  return (
    <>
      {/* 🔹 HERO SLIDER */}
      <div
        id="bookCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
              alt="Books"
            />
            <div className="carousel-caption">
              <h2>Discover Your Next Favorite Book 📚</h2>
              <p>Explore thousands of books in our store</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
              alt="Library"
            />
            <div className="carousel-caption">
              <h2>Knowledge Starts Here</h2>
              <p>Read. Learn. Grow.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba"
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
              alt="Reading"
            />
            <div className="carousel-caption">
              <h2>Best Sellers & Classics</h2>
              <p>Handpicked books just for you</p>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 FEATURED SECTION */}
      <div className="container mt-5 text-center">
        <h2 className="mb-3">📖 Welcome to Our Bookstore</h2>
        <p className="text-muted">
          Browse our collection of novels, academic books, self-help guides and more.
          Find your perfect read today!
        </p>
      </div>

      {/* 🔹 BOOK LIST */}
      <div className="container mt-4">
        <h3 className="mb-4 text-center">📚 Latest Books</h3>

        <div className="row">
          {currentBooks.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>

        {/* 🔹 PAGINATION */}
        <div className="d-flex justify-content-center gap-3 mt-4">
          <button className="btn btn-secondary" onClick={prevPage}>
            Previous
          </button>
          <button className="btn btn-primary" onClick={nextPage}>
            Next
          </button>
        </div>
      </div>

      {/* 🔹 FOOTER */}
      <Footer/>
      </>
  );
}

export default Home;
