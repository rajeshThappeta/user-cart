import exp from "express";
import { ProductModel } from "../models/productModel.js";
export const productRouter = exp.Router();

//Create user
productRouter.post("/products", async (req, res) => {
  //get proudct from client
  let newProduct = req.body;
  //save
  let newProductDoc = await ProductModel.create(newProduct);
  //res
  res
    .status(201)
    .json({ success: true, message: "Product created", data: newProductDoc });
});

//Update a product by id
productRouter.put("/products/:productId", async (req, res) => {
  //get product id from url
  let productId = req.params.id;
  //modified product from clinet
  let modifiedProduct = req.body;
  //update
  let updatedProduct = await ProductModel.findByIdAndUpdate(
    productId,
    { $set: { ...modifiedProduct } },
    { new: true, runValidators: true },
  );

  //rs
  res
    .status(200)
    .json({ success: true, message: "Product updated", data: updatedProduct });
});
