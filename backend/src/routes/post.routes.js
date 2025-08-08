const controller = require("../controllers/post.controller");
module.exports = (express, app) => {
  const controller = require("../controllers/post.controller.js");
  const router = express.Router();

  // Select all posts.
  router.get("/", controller.all);

  // Select all posts for a product
  router.get("/:product_id", controller.product);

  // Create a new post.
  router.post("/", controller.create);

  // Update a post.
  router.put("/:post_id", controller.update);

  // Delete a post.
  router.post("/:post_id", controller.delete);


  // Add routes to server.
  app.use("/api/posts", router);
};
