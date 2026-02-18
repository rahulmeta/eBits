const User = require("./User");
const Item = require("./Item");
const Bill = require("./Bill");
const BillItem = require("./BillItem");

User.hasMany(Bill, { foreignKey: "userId" });
Bill.belongsTo(User);

Bill.hasMany(BillItem, { foreignKey: "billId" });
BillItem.belongsTo(Bill);

Item.hasMany(BillItem, { foreignKey: "itemId" });
BillItem.belongsTo(Item);

module.exports = { User, Item, Bill, BillItem };
