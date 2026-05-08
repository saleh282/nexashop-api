const app=require("./app.js")
const dotenv=require("dotenv").config({path:"./config/config.env"})
const chalk=require("chalk")
const PORT = process.env.PORT ;
const dbConnect=require("./config/dbConnect.js")


dbConnect()

app.listen(PORT,()=>{
    console.log(chalk.bgGray(`the server is run at port${PORT}`));
    
})