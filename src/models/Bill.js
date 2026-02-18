const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Bill = sequelize.define("Bill", {
  totalAmount: DataTypes.DECIMAL(10,2),
  status: { type: DataTypes.STRING, defaultValue: "ACTIVE" }
});

module.exports = Bill;
