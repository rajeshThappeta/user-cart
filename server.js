import exp from "express";
import { connect } from "mongoose";
import { userRouter } from "./api/userAPI.js";
import { productRouter } from "./api/productAPI.js";


const app = exp();

app.use(exp.json());

app.use("/user-api", userRouter);
app.use("/product-api", productRouter);

const port=process.env.PORT

async function connectDB() {
  try {
    await connect("mongodb://localhost:27017/user-cart");
    console.log("DB Connected");
    app.listen(4000, () => console.log('server listening on 4000'));
  } catch (err) {
    console.log("err in db connect :", err);
  }
}

connectDB();

app.use((err, req, res, next) => {
  console.log("err is", err);
  res.json({ success: false, message: err.message });
});


