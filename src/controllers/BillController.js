const BillRepository = require("../repository/BillRepository");
const BillService = require("../services/BillService");

class BillController {

  static async create(req, res) {
    try {
      BillService.validateItems(req.body.items);
      res.json(await BillRepository.createBill(req.user.id, req.body.items));
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  }

  static async update(req, res) {
    try {
      BillService.validateItems(req.body.items);
      res.json(await BillRepository.updateBill(req.params.id, req.body.items));
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  }

  static async cancel(req, res) {
    try {
      res.json(await BillRepository.cancelBill(req.params.id));
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  }
}

module.exports = BillController;
