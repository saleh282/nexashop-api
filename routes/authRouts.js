const express=require("express")
const authControllers=require("../controller/authControllers")
const validator=require("../middleware/validator")
const registerSchema=require("../validators/register")
const loginSchema=require("../validators/login")
const router=express.Router()

router.route("/signup").post(validator(registerSchema),authControllers.signup)
router.route("/login").post(validator(loginSchema),authControllers.login)
module.exports=router