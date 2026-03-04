const {Router}= require("express");
const { model } = require("mongoose");
const authContrller = require("../controller/auth.controller");

const authRoute = Router();

authRoute.post("/register",authContrller.registerUserContrller);

authRoute.post("/login",authContrller.loginUserController);

module.exports =  authRoute;