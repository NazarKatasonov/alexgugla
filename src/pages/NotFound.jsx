import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page">
      <h2 className="page-title">404: page not found</h2>
      <Link to="/" className="btn">
        Back to home
      </Link>
    </section>
  );
}