import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm">
        
        {/* Book Image */}
        <img
          src={book.imageUrl || "https://via.placeholder.com/200x250?text=Book"}
          className="card-img-top"
          alt={book.title}
          style={{ height: "250px", objectFit: "cover" }}
        />

        <div className="card-body text-center">
          <h6 className="card-title fw-bold">{book.title}</h6>
          <p className="text-muted mb-1">{book.author}</p>
          <p className="text-success fw-bold">₹{book.price}</p>

          <Link to={`/books/${book._id}`} className="btn btn-outline-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
