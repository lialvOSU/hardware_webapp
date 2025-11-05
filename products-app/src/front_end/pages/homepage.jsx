import React from 'react';
import { Link } from 'react-router-dom';  // React Router for navigation
import "../styles.css"

const HomePage = () => {
  return (
    <div>
      <h1>Homepage</h1>

      <div className="button-container">
        <Link to="/products">
          <button>Products</button>
        </Link>
        <Link to="/customers">
          <button>Customers</button>
        </Link>
        <Link to="/history">
          <button>History</button>
        </Link>
      </div>

      <p>Click on a button to take you to that page</p>
    </div>
  );
};

export default HomePage;