const express = require('express');
const router = express.Router();
const controller = require("../controllers/controller");

router.get("/getProducts",controller.getProducts);
router.get("/getProducts/:id",controller.getProductsById);
router.post("/addProducts",controller.addProducts);
router.put("/updateProducts/:id",controller.updateProducts);
router.delete("/deleteProducts/:id",controller.deleteProducts);

module.exports = router;