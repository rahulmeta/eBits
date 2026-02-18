require("dotenv").config();
const app = require("./app");
const sequelize = require("./config/database");
require("./models");

sequelize.sync().then(() => {
  console.log("DB connected");
  app.listen(process.env.PORT, () =>
    console.log("Server running on " + process.env.PORT)
  );
});
