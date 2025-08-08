const db = require("../database");
const {where} = require("sequelize");

// Select all posts from the database.
exports.all = async (req, res) => {
  const posts = await db.post.findAll();

  // Can use eager loading to join tables if needed, for example:
  // const posts = await db.post.findAll({ include: db.user });

  // Learn more about eager loading here: https://sequelize.org/master/manual/eager-loading.html

  res.json(posts);
};

exports.product = async (req, res) => {
  const posts = await db.post.findAll( {
    where: {
      product_id: req.params.product_id
    }
  });

  res.json(posts);
}

// Create a post in the database.
exports.create = async (req, res) => {
  const post = await db.post.create({
    text: req.body.text,
    rating: req.body.rating,
    email: req.body.email,
    product_id: req.body.product_id
  });

  res.json(post);
};

// Update a post
exports.update = async (req, res) => {
  try {
    const post = await db.post.findByPk(req.params.post_id);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const updatedData = {
      text: req.body.text,
      rating: req.body.rating
    };

    console.log("Updating product with data: ", updatedData);

    await post.update(updatedData);

    const updatedProduct = await db.post.findByPk(req.params.post_id);

    res.json(updatedProduct);
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ error: "An error occurred while updating the post" });
  }
};

// Delete a product from the database.
exports.delete = async (req, res) => {
  try {
    const post = await db.post.findByPk(req.params.post_id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    await post.destroy();
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ error: "An error occurred while deleting the post" });
  }
};
