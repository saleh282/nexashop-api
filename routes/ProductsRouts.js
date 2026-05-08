const express = require("express");
const productsControllers = require("../controller/ProductsControllers");
const router = express.Router();


router.route("/").get(productsControllers.getAllProducts)
router.route("/get-status").get(productsControllers.getStatus)
module.exports = router;