const AppError = require("../utils/classError");

module.exports = (err, req, res, next) => {
    let error = err;

    // Resource not found (invalid ObjectId)
    if (err.name === "CastError") {
        error = new AppError("id error", 404);
    }

    // Duplicate key
    if (err.code === 11000) {
        error = new AppError("Email already exists", 400);
    }

    // Validation errors
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(val => val.message);
        error = new AppError(messages.join(", "), 400);
    }

    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Internal server error"
    });
};
