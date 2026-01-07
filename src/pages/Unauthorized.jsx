import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="text-center mt-10 text-xl text-red-600">
      <h1>Unauthorized</h1>
      <p>You do not have permission to view this page.</p>
      <Link to="/login" className="text-blue-500 underline mt-4">
        Go to Login
      </Link>
    </div>
  );
};

export default Unauthorized;
