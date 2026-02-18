const router = require("express").Router();
const BillController = require("../controllers/BillController");
const Auth = require("../middleware/authMiddleware");

router.post("/", Auth.verifyAccessToken, BillController.create);
router.put("/:id", Auth.verifyAccessToken, BillController.update);
router.put("/cancel/:id", Auth.verifyAccessToken, BillController.cancel);

module.exports = router;
