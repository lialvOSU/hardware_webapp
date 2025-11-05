import React from 'react';
import {Link} from 'react-router-dom';

function ProductsTable ({products, setProducts}){
    
    const onDelete = async(id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");

        if (confirmDelete){
            const response = await fetch(`http://localhost:5000/api/products/${id}`, {method: "DELETE"});
            if (response.status == 204){
                alert('Successfully deleted product');
                setProducts(products.filter(products => products._id !== id))
            }else{
                alert('Failed to delete product');
            }
        }
    }
    
    return(
        <div>

            <table id="productTable">
            
            <thead>
                <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Date Added</th>
                <th>Quantity</th>
                </tr>
            </thead>

            <tbody>
                {products.map(product => (
                <tr key={product._id}>
                    <td>{product._id}</td>
                    <td>
                        <Link to={`/products/${product._id}`}>
                            {product.name}
                        </Link>
                    </td>
                    <td>{product.dateAdded}</td>
                    <td>{product.quantity}</td>
                    <td>    
                        <button>Edit</button>

                        <button onClick={() => onDelete(product._id)}>Delete</button>
                        
                        <Link to={`/products/${product._id}`}>
                        <button>Details</button>
                        </Link>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
    )
}

export default ProductsTable;