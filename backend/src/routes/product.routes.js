const controller = require("../controllers/product.controller");
module.exports = (express, app) => {
  const controller = require("../controllers/product.controller.js");
  const router = express.Router();

  // Select all products
  router.get("/", controller.all);

  // Select all specials products
  router.get("/specials", controller.allSpecials);

  // Select all standard (non-special) products
  router.get("/standards", controller.allStandards);

  // Select a single product with product id
  router.get("/:pid", controller.one);


  // Create a new product
  router.post("/", controller.create);

  // Update products with product id
  router.put("/:pid", controller.update);

  // Delete product with product id
  router.delete("/:pid", controller.delete);

  // Add routes to server.
  app.use("/api/products", router);
};

