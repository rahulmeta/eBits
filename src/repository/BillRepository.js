const sequelize = require("../config/database");
const { Bill, BillItem, Item } = require("../models");

class BillRepository {

  static async createBill(userId, items) {
    const t = await sequelize.transaction();
    try {
      const bill = await Bill.create({ userId, totalAmount: 0 }, { t });
      let total = 0;

      for (const i of items) {
        const item = await Item.findByPk(i.itemId, { t });
        if (!item || item.stock < i.quantity)
          throw new Error("Stock issue");

        await BillItem.create({
          billId: bill.id,
          itemId: item.id,
          quantity: i.quantity,
          price: item.price
        }, { t });

        item.stock -= i.quantity;
        await item.save({ t });

        total += item.price * i.quantity;
      }

      bill.totalAmount = total;
      await bill.save({ t });

      await t.commit();
      return bill;
    } catch (e) {
      await t.rollback();
      throw e;
    }
  }

  static async updateBill(billId, items) {
    const t = await sequelize.transaction();
    try {
      const bill = await Bill.findByPk(billId, { t });
      if (!bill || bill.status !== "ACTIVE")
        throw new Error("Invalid bill");

      let total = bill.totalAmount;

      for (const i of items) {
        const item = await Item.findByPk(i.itemId, { t });
        if (!item || item.stock < i.quantity)
          throw new Error("Stock issue");

        const existing = await BillItem.findOne({
          where: { billId, itemId: i.itemId }, t
        });

        if (existing) {
          existing.quantity += i.quantity;
          await existing.save({ t });
        } else {
          await BillItem.create({
            billId,
            itemId: i.itemId,
            quantity: i.quantity,
            price: item.price
          }, { t });
        }

        item.stock -= i.quantity;
        await item.save({ t });

        total += item.price * i.quantity;
      }

      bill.totalAmount = total;
      await bill.save({ t });

      await t.commit();
      return bill;
    } catch (e) {
      await t.rollback();
      throw e;
    }
  }

  static async cancelBill(billId) {
    const t = await sequelize.transaction();
    try {
      const bill = await Bill.findByPk(billId, { t });
      if (!bill || bill.status === "CANCELLED")
        throw new Error("Cannot cancel");

      const billItems = await BillItem.findAll({ where: { billId }, t });

      for (const bi of billItems) {
        const item = await Item.findByPk(bi.itemId, { t });
        item.stock += bi.quantity;
        await item.save({ t });
      }

      bill.status = "CANCELLED";
      await bill.save({ t });

      await t.commit();
      return bill;
    } catch (e) {
      await t.rollback();
      throw e;
    }
  }
}

module.exports = BillRepository;
