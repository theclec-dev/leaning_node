import express from 'express';
//const express = require('express'); fomrer import statement
import {printHello, printGoodby as goodBye} from '../page.js';
import {v4 as uuidv4} from 'uuid';

const app = express();


app.use(express.json());

//In-memory database (false DB)
const products = [];

function findProductIndex(id){
    //Step 1: Get the product ID from the request parameters
    const productId = parseInt(id);
    //Step 2: Find the product in the products array based on the product ID
    const productIndex = products.findIndex((product)=> product.id === productId);
    return productIndex;
}

function findProduct(id){
    const productIndex = findProductIndex(id);
     if(productIndex === -1){
        return null;
    } 
    return products[productIndex];
}

function getLastId(){
    //Step 1: Check if the products array is empty
    //If it is empty, return 0 as the last ID
    if(products.length === 0){
        return 0;
    }

    //Step 2: Get the last product in the products array.
    const lastProductIndex = products.length -1;

    //Step 3: 
    const lastProduct = products[lastProductIndex];

    return lastProduct.id;
}

// app.get('/products', (req, res)=>{
//     res.send("The products are here");
// });
/**
 * C - Create (POST)
 * R - Read (GET)
 * U - Update (PUT/PATCH)
 * D - Delete (DELETE)
 */


/**Read all products*/
app.get('/products', (req, res)=>{
    res.json(products);
});

/**Create a product*/
app.post('/products', (req, res)=>{
    //Step 1: Check if the product ID is provided in the request body
    //If yes, return a 400 Bad Request response with an error message
    if(req.body.id){
        return res.status(400).json({error: "Product ID should not be provided"});
    }

    //Step 2: Generate a new product ID based on the last id in the products array (false DB)
    // const lastId = getLastId();
    // const productId = lastId + 1;

    const productId = uuidv4();
    
    //Step 3: Add the generated product ID to the request body
    req.body.id = productId;

    //Step 4: Add createdAt and updateAt timestamps to the request body
    const createdAt = new Date();
    const updateAt = new Date();
    req.body.createdAt = createdAt;
    req.body.updateAt = updateAt;
    
    //Step 5: Create the product from the now updated request body.
    const product = req.body;

    //Step 6: Add the product to the products array (false DB)
    products.push(product);

    //Step 6: Return the created product as a JSON response
    res.json(product);
});

/**Fetch a singleproduct */
app.get('/products/:id', (req, res)=>{

    // const productIndex = findProductIndex(req.params.id);
    // if(productIndex === -1){
    //     return res.status(404).json({error: "Product not found"});
    // }
    const product = findProduct(req.params.id);
    if(!product){
        return res.status(404).json({error: "Product not found"});
    }
    //Step 4: Returning the product as a JSON response
    res.json(product);
});

/**Update a product */
app.put('/products/:id', (req, res)=>{
   const product = findProduct(req.params.id);
   if(!product){
    return res.status(404).json({error: "Product not found"});
   }

   if(!req.body.quantity){
    return res.status(400).json({error: "Quantity is required"});
   }

   product.quantity = req.body.quantity;
   product.updateAt = new Date();

   const productIndex = findProductIndex(req.params.id);
   products[productIndex] = product;

    res.json(product);
});

//**Delete a product */
app.delete('/products/:id', (req, res) => {
    const product = findProduct(req.params.id);
    if(!product){
        return res.status(404).json({error: "Product not found"});
    }
    const productIndex = findProductIndex(req.params.id);
    products.splice(productIndex, 1);
    res.json({message: "Product deleted successfully"});

});


app.listen(1982,()=>{
    console.log("Server is running on port 1982");
});


let isTrue = false;
let isFalse = !isTrue;

console.log(isFalse);
