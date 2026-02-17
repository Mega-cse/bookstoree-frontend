import React, { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

const Books = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("https://bookstore-backend-xn67.onrender.com/api/books");
        setBooks(res.data); // adjust if needed
      } catch (error) {
        console.log(error);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="container mt-4">
      <h2>All Books</h2>

      <div className="row">
        {books?.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Books;
