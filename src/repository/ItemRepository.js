const { Item } = require("../models");

class ItemRepository {
  static create(data) {
    return Item.create(data);
  }

  static update(id, data) {
    return Item.update(data, { where: { id } });
  }

  static delete(id) {
    return Item.destroy({ where: { id } });
  }

  static getAll() {
    return Item.findAll();
  }
}

module.exports = ItemRepository;
