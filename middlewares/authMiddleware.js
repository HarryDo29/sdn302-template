const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.redirect("/auth/login");
        }

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.redirect("/auth/login");
            }
            req.userId = decoded.userId;
            next();
        })

    } catch (error) {
        res.redirect("/auth/login");
    }
};

module.exports = authMiddleware;
