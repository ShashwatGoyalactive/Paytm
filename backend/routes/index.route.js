const express = require("express");
const rootRouter = express.Router();
const userRouter = require("./user.route.js");
const accountRouter = require("./account.route.js");

rootRouter.use("/user", userRouter);
rootRouter.use("/account" , accountRouter);

module.exports= rootRouter;
