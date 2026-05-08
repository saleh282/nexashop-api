const express = require("express");
const UserController = require("../controller/UsersControllers.js");
const router = express.Router();
const auth=require("../middleware/auth.js")
const restrictTo=require("../middleware/restrictTo.js")


router.route("/")
    .get(auth,restrictTo("admin","user"),UserController.getAllUsers)
    .post(UserController.createUser);

router.route("/deleted").get(UserController.getDeletedUsers);

router.route("/:id")
    .get(UserController.getOneUser)
    .patch(UserController.updateUser)
    .delete(UserController.deleteUser);


module.exports = router;
