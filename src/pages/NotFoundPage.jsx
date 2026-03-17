import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="container not-found">
      <p className="eyebrow">404</p>
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist in this frontend build.</p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
