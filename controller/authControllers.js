const User = require("../model/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { promisify } = require("util")
const dotenv=require("dotenv").config({path:"./config/config.env"})


const jwtSign=promisify(jwt.sign)// بتاخد تلاته بارمتر

// =================sign up===================

exports.signup = async (req, res) => {
    // check email is exists
    let { email, password } = req.body
    let findUser = await User.findOne({ email })
if (findUser) {
    return res.status(400).json({
        success: false,
        message: "Email already exists"
    });
}
    // hashing pass
    let salt = await bcrypt.genSalt(10)
    let hashedPassword = await bcrypt.hash(password, salt)
    // res.send("sss")
    let user = await User.create({ ...req.body, password: hashedPassword ,isDeleted:false})
    user.password = undefined

    res.status(201).json({
        user
    })
}

// ==================login==================
exports.login = async (req, res) => {
    try {
        let { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        let findUser = await User.findOne({ email }).select("+password");
        if (!findUser) {
            return res.status(400).json({ message: "Invalid credential" });
        }

        let isMatched = await bcrypt.compare(password, findUser.password);
        if (!isMatched) {
            return res.status(400).json({ message: "Invalid credential" });
        }
        let token=await jwtSign({id:findUser._id},process.env.SECRET_KEY,{expiresIn:"7d"})

        findUser.password = undefined;

        res.status(200).json({
        token
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
