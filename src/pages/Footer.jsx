function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 p-4">
      <div className="container text-center">
        <h5>📚 BookStore</h5>
        <p>Your one-stop destination for all books</p>

        <div className="mb-3">
          <a href="#" className="text-white mx-2">Facebook</a>
          <a href="#" className="text-white mx-2">Instagram</a>
          <a href="#" className="text-white mx-2">Twitter</a>
          <a href="#" className="text-white mx-2">LinkedIn</a>
        </div>

        <p className="mb-0">
          © {new Date().getFullYear()} BookStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
