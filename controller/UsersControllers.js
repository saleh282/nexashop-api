const User = require("../model/userModel");
const { features } = require("../utils/features.js");
const AppError = require("../utils/classError.js");
const asyncCatch = require("../utils/asyncCatch.js");
const bcrypt = require("bcrypt");

// ========================get all users=======================
exports.getAllUsers = asyncCatch(async (req, res) => {
    let query = User.find({ isDeleted: false });
    query = features(query, req.query);
    const users = await query;

    res.status(200).json({
        success: true,
        UsersCount: users.length,
        users
    });
});

// ========================get one user by id=======================
exports.getOneUser = asyncCatch(async (req, res, next) => {
    const user = await User.findById({_id:req.params.id,    isDeleted: false
});

    if (!user) {
        return next(new AppError("USER NOT FOUND", 404));
    }

    res.status(200).json({
        success: true,
        user
    });
});

// ========================create user=======================
exports.createUser = asyncCatch(async (req, res, next) => {
    const { password, ...rest } = req.body;

    // hashing password لو موجود
    const hashedPassword = password ? await bcrypt.hash(password, 10) : undefined;

    const user = await User.create({
        ...rest,
        password: hashedPassword,
        isDeleted: false
    });

    res.status(201).json({
        success: true,
        user
    });
});

// ========================update user=======================
exports.updateUser = asyncCatch(async (req, res, next) => {
  const user = await User.findOneAndUpdate(
    { _id: req.params.id, isDeleted: false },
    { ...req.body },
    { new: true, runValidators: true }
);


    if (!user) {
        return next(new AppError("USER NOT FOUND TO UPDATE", 404));
    }

    res.status(200).json({
        success: true,
        user
    });
});

// ========================delete user=======================
exports.deleteUser = asyncCatch(async (req, res, next) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true, deletedAt: Date.now() },
        { new: true }
    );

    if (!user) {
        return next(new AppError("USER NOT FOUND TO DELETE", 404));
    }

    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        user
    });
});

// ========================get deleted users=======================
exports.getDeletedUsers = asyncCatch(async (req, res, next) => {
    const users = await User.find({ isDeleted: true });

    res.status(200).json({
        success: true,
        UsersCount: users.length,
        users
    });
});
