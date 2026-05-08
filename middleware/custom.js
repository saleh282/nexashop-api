module.exports=(req,res,next)=>{
    console.log("custom middle");
    next()
    
}