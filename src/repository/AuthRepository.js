const { User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

class AuthRepository {

  static async register(data) {
    const hash = await bcrypt.hash(data.password, 10);
    return User.create({ ...data, password: hash });
  }

  static async login(data) {
    const user = await User.findOne({ where: { email: data.email } });
    if (!user) throw new Error("User not found");

    const match = await bcrypt.compare(data.password, user.password);
    if (!match) throw new Error("Invalid credentials");

    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.ACCESS_EXPIRE }
    );

    const refreshToken = jwt.sign(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.REFRESH_EXPIRE }
    );

    user.refreshToken = refreshToken;
    await user.save();

    return { accessToken, refreshToken };
  }

  static async refresh(token) {
    const user = await User.findOne({ where: { refreshToken: token } });
    if (!user) throw new Error("Invalid refresh token");

    return jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.ACCESS_EXPIRE }
    );
  }
}

module.exports = AuthRepository;
