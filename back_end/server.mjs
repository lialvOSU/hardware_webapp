import express from "express";
import 'dotenv/config';
import cors from "cors";
import {createConnection, findProducts, createProduct, deleteProduct, editProduct, findProductsbyID} from "./models/products.mjs"

const PORT = 5000

const app = express();

app.use(cors());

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
// Name: GET API PRODUCTS WITH ID
//
// Used Functions: findProductsbyID(id)
//
// Description: Retrieves object with ID from the products database. 
//-------------------------------------------------------------------------------------------------------------------------------------------------------
app.get("/api/products/:id", async (req, res) => {
    // Request ID
    const id = req.params.id;
    
    try {
        const product = await findProductsbyID(id);
        res.json(product);

        if (product == null){
            return res.status(404).send("Not Found");
        }

    } catch (err){
        res.status(500).json({ error: "Cannot find product"});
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
        const {name, quantity, description, manufacturer, location} = req.body;
        const product = await createProduct(name, quantity, description, manufacturer, location);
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
app.delete("/api/products/:id", async (req, res) =>{
    // Request ID
    const id = req.params.id;
    try{

    const deletedProduct = await deleteProduct(id);

        if(deletedProduct){
            return res.status(204).send();
        }
        else if (!deletedProduct){
            return res.status(404).send("Product cannot be found");
        }
    } catch (err){
        return res.status(400).send("Product cannot be deleted");
    }
});

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: PUT API PRODUCTS
//
// Used Functions: editProduct()
//
// Description: Receives an ID. Tries to update product when given a JSON object from user. If successful, return status 200 and message. If not successful, return status 400 and message. If cannot be found, return status 404
//-------------------------------------------------------------------------------------------------------------------------------------------------------
app.put("/api/products/:id", async (req, res) =>{
    try{
        const id = req.params.id;
        const updateData = req.body;

        const updateProduct = await editProduct(id, updateData);

        if(updateProduct){
            return res.status(200).json(updateProduct);
        } else if (!updateProduct){
            return res.status(404).json({error: "Product cannot be found"});
        }
        } catch(err){
            return res.status(400).json({error: "Product could not be edited"});
    }
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});