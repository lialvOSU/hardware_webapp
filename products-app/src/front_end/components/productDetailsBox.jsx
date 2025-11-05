import React from 'react';
import '../styles.css';

function ProductDetailsBox({product}){
    if (!product) {
    // Show a loading state or a message if the product data is not available
    return <p>Loading a details...</p>;
    }
    
    return (
        <div>

        <h1>{product.name}</h1>
        
        <div className="box">

        <p><strong>ID:</strong> {product._id}</p>
        <p><strong>Date Added:</strong> {product.dateAdded}</p>
        <p><strong>Quantity:</strong> {product.quantity}</p>
        <p><strong>Description:</strong> {product.description} </p>
        <p><strong>Manufacturer:</strong> {product.manufacturer}</p>
        <p><strong>Location:</strong> {product.location}</p>

        </div>

        <div>
            <button>Edit</button>
            <button>Delete</button>
        </div>

        </div>
    )
}

export default ProductDetailsBox;