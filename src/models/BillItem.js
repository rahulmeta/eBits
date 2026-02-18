const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const BillItem = sequelize.define("BillItem", {
  quantity: DataTypes.INTEGER,
  price: DataTypes.DECIMAL(10,2)
});

module.exports = BillItem;
