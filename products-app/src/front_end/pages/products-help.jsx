import React from 'react';
import { Link } from 'react-router-dom';  // React Router for navigation
import "../styles.css"

const ProductsHelp = () => {
  return (
    <div>

    <div>

    <Link to="/products" className="back-button">Back</Link>

    </div>

    <div class="box"> 

        <p> <strong>This page displays all products from our warehouse.</strong></p>

        <p> <strong>Details: </strong>To display detailed information for a product, click on the name of the product or click on the details button.</p>

        <p> <strong>Sort: </strong>To sort products, click on the sort button.</p>

        <p> <strong>Search: </strong>To search for a specific product, enter the name of the product in the search bar, and click the search button.</p>

        <p> <strong>Add: </strong>To add a new product, click on the add button and enter the information in the boxes provided.</p>

        <p> <strong>Edit: </strong>To edit a product, click on the edit button.</p>

        <p> <strong>Delete: </strong>To delete a product, click on the delete button.</p>
        
    </div>

    </div>
  );
};

export default ProductsHelp;