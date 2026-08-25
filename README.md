# User–Product Management App

Build a simple backend application using Node.js, Express.js, MongoDB, and Mongoose.

The application will have two collections:

    1. Users
    - name
    - email
    - cart 

    2. Products
    - name
    - price











Requirement:
A user can be associated with a product. Store the product's ObjectId as a reference inside the User document.

Implement APIs to:

1. Create User
   POST /user-api/users

2. Create Product
   POST /product-api/products

3. Add Product to User Cart
   POST /user-api/users/:userId/cart/:productId

4. Read User with Cart
   GET /user-api/users/:userId

Use Mongoose `ref` and `populate()` to retrieve the complete product details while reading the user.

Goal:
Understand how MongoDB references work and how Mongoose `populate()` retrieves related data from another collection.



















user --->cart



Users.       

{
   name:"",
   email:"",
   mobile:"",
   cart:[
          ref to TV product(_id)
         ,
         ref to laptop product(_id)
   ]     
}


Products:
{
   _id:ObjectId(""),
   productName:"tv",
   price:80000
}

{
    _id:Object(""),
   productName:"laptop",
   price:100000
}


Embedding document --> Wrong
Reference document ---> Right