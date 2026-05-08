const Product = require("../model/productModel.js");
const { features } = require("../utils/features");

// ========================get all products=======================
exports.getAllProducts = async (req, res) => {
  try {
    let query = Product.find({ isDeleted: false });

    query = features(query, req.query);

    const products = await query;

    res.status(200).json({
      success: true,
      ProductsCount: products.length,
      products
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
exports.getStatus=async(req,res)=>{
  let status=await Product.aggregate([
    {$group:{
      _id:"$category",
      sum:{$sum:1} , //يحسب كل حاجه فال category
      min:{$min:"$price"},
      max:{$max:"$price"},
      avg:{$avg:"$price"}
    }}
  ])
  res.status(200).json({
    status
  })
}
