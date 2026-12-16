import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const NotFound = () => {
  return (
    <div className="we-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <SEO
        title="Page not found"
        description="The page you were looking for could not be found."
        path="/404"
        noIndex
      />
      <div className="we-card max-w-xl p-8">
        <h1 className="text-section font-semibold text-ink">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-muted">
          That page does not exist or has moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="we-btn we-btn-primary">
            Home
          </Link>
          <Link to="/contact" className="we-btn we-btn-outline">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
