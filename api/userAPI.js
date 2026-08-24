import exp from "express";
import { UserModel } from "../models/userModel.js";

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
userRouter.put("/users/:userId/cart/:productId", async (req, res) => {});

//Read User by id
userRouter.get("/users/:userId", async (req, res) => {});
