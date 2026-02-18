const jwt = require("jsonwebtoken");
require("dotenv").config();

class AuthMiddleware {
  static verifyAccessToken(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token" });

    jwt.verify(token, process.env.JWT_ACCESS_SECRET, (err, user) => {
      if (err) return res.status(403).json({ message: "Invalid token" });
      req.user = user;
      next();
    });
  }
}

module.exports = AuthMiddleware;
