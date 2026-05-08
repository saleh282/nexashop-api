module.exports = (...roles) => {
    return async (req, res, next) => {
        const user = req.user;

        if (!user) {
            return res.status(401).json({ message: "You are not logged in" });
        }

        if (!roles.includes(user.role)) {
            return res.status(403).json({
                message: "This route is protected for admin"
            });
        }

        next();
    };
};
