import {useState, useEffect} from 'react';
import '../styles.css';
import {Link} from 'react-router-dom';
import ProductsTable from '../components/productsTable';

function ProductsPage() {
    const [products, setProducts] = useState([]);

    const loadProducts = async () => {
        try {
        const response = await fetch("http://localhost:5000/api/products");
        if(!response.ok) throw new Error ("Failed to fetch products");
        const products = await response.json();
        setProducts(products);
        } catch (err){
            console.error(err);
            alert("There has been an error fetching products");
        }
    }  


    useEffect(() => {
        loadProducts();
    }, []);


    return (
        <div>
            
            <h1>Products</h1>

            <Link to="/homepage" className="back-button">Back</Link>

            <Link to="/products-help" className="back-button">Help</Link>

            <div>
                <input type="text" id="searchBar" placeholder="Search for a product" />
                <button>Search</button>
            </div>

            <div>
                <button>Sort</button>
            </div>

            <div>
                <button>Add</button>
            </div>
 
            <ProductsTable products={products} setProducts={setProducts} />
        </div>
    );

}

export default ProductsPage;