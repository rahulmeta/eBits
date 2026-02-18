const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Item = sequelize.define("Item", {
  name: DataTypes.STRING,
  price: DataTypes.DECIMAL(10,2),
  stock: DataTypes.INTEGER
});

module.exports = Item;
