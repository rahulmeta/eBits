const AuthRepository = require("../repository/AuthRepository");

class AuthController {
  static async register(req, res) {
    try {
      const user = await AuthRepository.register(req.body);
      res.json(user);
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  }

  static async login(req, res) {
    try {
      const tokens = await AuthRepository.login(req.body);
      res.json(tokens);
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  }

  static async refresh(req, res) {
    try {
      const token = await AuthRepository.refresh(req.body.refreshToken);
      res.json({ accessToken: token });
    } catch (e) {
      res.status(403).json({ message: e.message });
    }
  }
}

module.exports = AuthController;
