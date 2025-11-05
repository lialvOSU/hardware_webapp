import {useState, useEffect} from 'react';
import '../styles.css';
import { Link, useParams } from 'react-router-dom';
import ProductDetailsBox from '../components/productDetailsBox';

function ProductDetails() {
    const {id} = useParams();
    const [product, setProduct] = useState(null);

    const loadProductDetails = async () => {
        const response = await fetch(`http://localhost:5000/api/products/${id}`);

        console.log("Response: ", response);

        if(!response.ok) throw new Error ("Failed to fetch product");

        const productData = await response.json();

        setProduct(productData);

    }; 

    useEffect(() => {
        loadProductDetails();
    }, [id]);

    return(
        <div>
            <Link to="/products" className="back-button">Back</Link>

            <ProductDetailsBox product={product} />
        </div>
    )

}

export default ProductDetails;