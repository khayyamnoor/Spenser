export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="nav-left">
          <span className="logo" aria-hidden="true">
            L<span className="star">★</span>
          </span>
          <span className="footer-copy">
            © {new Date().getFullYear()} Lessismoore. All rights reserved.
          </span>
        </div>
        <nav className="footer-links">
          <a href="#">Privacy Policy</a>
          <span className="sep">/</span>
          <a href="#">Refund Policy</a>
        </nav>
      </div>
    </footer>
  );
}
