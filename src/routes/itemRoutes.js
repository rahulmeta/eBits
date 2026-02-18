const router = require("express").Router();
const ItemController = require("../controllers/ItemController");
const Auth = require("../middleware/authMiddleware");

router.get("/", Auth.verifyAccessToken, ItemController.getAll);
router.post("/", Auth.verifyAccessToken, ItemController.create);
router.put("/:id", Auth.verifyAccessToken, ItemController.update);
router.delete("/:id", Auth.verifyAccessToken, ItemController.delete);

module.exports = router;
