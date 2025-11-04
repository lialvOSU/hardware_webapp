import express from "express";
import 'dotenv/config';
import {createConnection, findProducts, createProduct, deleteProduct} from "./models/products.mjs"

const PORT = 3000

const app = express();
app.use(express.json());

await createConnection();

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: GET API PRODUCTS
//
// Used Functions: findProducts()
//
// Description: Retrieves all objects in the products DB. Used for dynamically creating a table to display data for products.
//-------------------------------------------------------------------------------------------------------------------------------------------------------
app.get("/api/products", async (req, res) => {
    try {
        // Retrieve all products for product page
        const products = await findProducts();
        res.json(products);
    } catch (err){
        res.status(500).json({ error: "Cannot find products"});
    }
});

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: POST API PRODUCTS
//
// Used Functions: createProduct()
//
// Description: Receives a JSON object from the user and adds to the database. If successful, returns status 201. If not successful, returns status 500.
//-------------------------------------------------------------------------------------------------------------------------------------------------------

app.post("/api/products", async (req, res) => {
    try{
        // Retrieve JSON object from user
        const {name, quantity, description, manufacturer} = req.body;
        const product = await createProduct(name, quantity, description, manufacturer);
        res.status(201).json(product);
    } catch (err){
        res.status(500).json({ error: "Failed to create product"});
    }
});

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: DELETE API PRODUCTS
//
// Used Functions: deleteProduct()
//
// Description: Receives an ID. Tries to delete the object with the correlating ID. If successful, return status 204. If cannot be found, return status 404. If not successful, return status 400
//-------------------------------------------------------------------------------------------------------------------------------------------------------
app.delete("/api/products", async (req, res) =>{
    try{
        const deletedProduct = await deleteProduct(req.params.id);
        if(deletedProduct){
            return res.status(204).json({message: "Product was deleted"});
        }
        else if (!deletedProduct){
            return res.status(404).json({error: "Product cannot be found"});
        }
    } catch (err){
        return res.status(400).json({error: "Product cannot be deleted"});
    }
});




app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});