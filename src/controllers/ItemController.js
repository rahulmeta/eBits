const ItemRepository = require("../repository/ItemRepository");
const ItemService = require("../services/ItemService");

class ItemController {

  static async create(req, res) {
    try {
      ItemService.validate(req.body);
      res.json(await ItemRepository.create(req.body));
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  }

  static async update(req, res) {
    try {
      ItemService.validate(req.body);
      await ItemRepository.update(req.params.id, req.body);
      res.json({ message: "Item updated" });
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  }

  static async delete(req, res) {
    await ItemRepository.delete(req.params.id);
    res.json({ message: "Item deleted" });
  }

  static async getAll(req, res) {
    res.json(await ItemRepository.getAll());
  }
}

module.exports = ItemController;
