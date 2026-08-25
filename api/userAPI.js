import exp from "express";
import { UserModel } from "../models/userModel.js";
import { ProductModel } from "../models/productModel.js";

export const userRouter = exp.Router();

//Create user
userRouter.post("/users", async (req, res) => {
  //get new user from client
  let newUser = req.body;
  //save user
  let newUserDoc = await UserModel.create(newUser);
  //res
  res
    .status(201)
    .json({ success: true, message: "User created", data: newUserDoc });
});

//Add a product to User cart
userRouter.put("/users/:userId/cart/:productId", async (req, res) => {
  //get userId and productId
  let userId = req.params.userId;
  let productId = req.params.productId;
  //verify userId and productId
  let user = await UserModel.findById(userId);
  if (!user) {
    return res.status(404).json({ success: false, message: "Invalid User" });
  }
  let product = await ProductModel.findById(productId);
  if (!product) {
    return res.status(404).json({ success: false, message: "Invalid Product" });
  }
  //update
  let updatedUser = await UserModel.findByIdAndUpdate(
    userId,
    { $push: { cart: productId } },
    { new: true, runValidators: true },
  );

  //res
  res.status(200).json({
    success: true,
    message: "Product added to User Cart",
    data: updatedUser,
  });
});

//Read User by id
userRouter.get("/users/:userId", async (req, res) => {
  //get userid
  let userId = req.params.userId;
  //find user by id
  let user = await UserModel.findById(userId).populate("cart","name price")
  //res
  res.status(200).json({
    success: true,
    message: "User details",
    data: user,
  });
});
