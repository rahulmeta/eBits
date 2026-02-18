class BillService {
  static validateItems(items) {
    if (!Array.isArray(items) || items.length === 0)
      throw new Error("Items required");

    items.forEach(i => {
      if (!i.itemId || i.quantity <= 0)
        throw new Error("Invalid item data");
    });
  }
}

module.exports = BillService;
