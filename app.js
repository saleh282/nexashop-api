const express = require("express")
const User = require("./model/userModel")
const UserController = require("./controller/UsersControllers")
const UserRouter = require("./routes/UsersRoutes")
const authRouter = require("./routes/authRouts.js")
const ProductRouter=require("./routes/ProductsRouts.js")
const custom = require("./middleware/custom.js")
const globalError = require("./middleware/globalError.js")
const morgan = require("morgan")
const app = express()
app.use(express.json())


app.use(morgan("dev"))
app.use('/users', UserRouter)
app.use('/Products', ProductRouter)
app.use('/auth', authRouter)
app.use(globalError)

module.exports = app
