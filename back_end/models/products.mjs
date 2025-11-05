import mongoose from 'mongoose';
import 'dotenv/config';

const PRODUCT_DB_NAME = 'products_db';
const PRODUCT_COLLECTION = 'products';

async function createConnection(){
    await mongoose.connect(process.env.MONGODB_CONNECT_STRING,
        {dbName: PRODUCT_DB_NAME});
        return mongoose.connection;
}

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: createModel
// 
// Arguments: none
//
// Returns: Model schema
//
// Description: If schema already exists in mongoDB, reuse model[products]. Else, create a new schema.
//-------------------------------------------------------------------------------------------------------------------------------------------------------
function createModel(){
    const productSchema = mongoose.Schema({
        name: {type: String, required: true},
        dateAdded: {type: Date, default: Date.now},
        quantity: {type: Number, required: true},
        description: {type: String, default: "No additional description"},
        manufacturer: {type: String, default: "Unknown"}, 
        location: {type:String, default: "Unknown"},
    });

    return (mongoose.models[PRODUCT_COLLECTION] || mongoose.model(PRODUCT_COLLECTION, productSchema));
}

const Product = createModel();

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: findProducts
// 
// Arguments: none
//
// Returns: All objects found in database
//
// Description: General function that finds all the objects that exist in the database products.
//-------------------------------------------------------------------------------------------------------------------------------------------------------

async function findProducts(){
    return await Product.find({});
}

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: findProductsbyID
// 
// Arguments: id
//
// Returns: Object with ID
//
// Description: Function that takes in an ID and displays all content for the object with ID.
//-------------------------------------------------------------------------------------------------------------------------------------------------------

async function findProductsbyID(id){
    try{
    const product = await Product.findById(id);
    if (product){
        return product;
    }
    if (!product){
        return null;
    }
    }catch(err){
        throw new Error("Product not found");
    }
}

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: createModel
// 
// Arguments: name, quantity, description, manufacturer
//
// Returns: Newly added object in mongoDB
//
// Description: Receives the parameters listed above, and creates a new object to add into mongoDB
//-------------------------------------------------------------------------------------------------------------------------------------------------------

const createProduct = async (name, quantity, description, manufacturer, location)=> {
    // Call constructor to create an instance of product
    const product = new Product({name: name, quantity: quantity, description: description, manufacturer: manufacturer, location: location});
    // Call to save object as document in MongoDB
    return product.save();
}

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: deleteProduct
// 
// Arguments: id
//
// Returns: Deleted object on the DB
//
// Description: Uses findByIdandDelete function from mongoose to delete an object when given an ID to the function.
//-------------------------------------------------------------------------------------------------------------------------------------------------------
const deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
}

//-------------------------------------------------------------------------------------------------------------------------------------------------------
// Name: editProduct
// 
// Arguments: id, updateObject
//
// Returns: Edited object
//
// Description: Uses findByIdAndUpdate function to insert a JSON object from user, and update the chosen object
//-------------------------------------------------------------------------------------------------------------------------------------------------------
const editProduct = async (id, updateObject) => {
    return await Product.findByIdAndUpdate(id, updateObject);
}


export {createConnection, createModel, findProducts, createProduct, deleteProduct, editProduct, findProductsbyID};