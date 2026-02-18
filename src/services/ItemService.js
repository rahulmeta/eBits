class ItemService {
  static validate(data) {
    if (!data.name || data.price <= 0 || data.stock < 0)
      throw new Error("Invalid item data");
  }
}

module.exports = ItemService;
