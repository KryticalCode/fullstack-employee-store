const db = require("../database");
const { Op } = require("sequelize");
const argon2 = require("argon2");

// Select all products from the database.
exports.all = async (req, res) => {
  const products = await db.product.findAll()

  res.json(products);
};

// Not strictly necessary since they can be separated using logic after retrieval but seems like better practice to separate them
// Select all product specials
exports.allSpecials = async (req, res) => {
  const products = await db.product.findAll({
    where: {
      discounted_percent: {
        [Op.gt]: 0
      },
    }
  })

  res.json(products);
};

// Select all product standards (non-specials)
exports.allStandards = async (req, res) => {
  const products = await db.product.findAll({
    where: {
      discounted_percent: {
        [Op.lte]: 0
      },
    }
  })

  res.json(products);
};

// Select one product from the database.
exports.one = async (req, res) => {
  const product = await db.product.findByPk(req.params.pid);

  res.json(product);
};


// Create a product in the database.
exports.create = async (req, res) => {
  const product = await db.product.create({
    name: req.body.name,
    description: req.body.description,
    weight: req.body.weight,
    price: req.body.price,
    discounted_percent: req.body.discounted_percent,
    image_url: req.body.image_url
  });

  res.json(product);
};

// Update a product
exports.update = async (req, res) => {
  try {
    const product = await db.product.findOne({ where: { product_id: req.params.pid } });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const updatedData = {
      name: req.body.name,
      description: req.body.description,
      weight: req.body.weight,
      price: req.body.price,
      discounted_percent: req.body.discounted_percent,
      image_url: req.body.image_url
    };

    console.log("Updating product with data: ", updatedData);

    await product.update(updatedData);

    const updatedProduct = await db.product.findOne({ where: { product_id: req.params.pid } });

    res.json(updatedProduct);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ error: "An error occurred while updating the product" });
  }
};

// Delete a product from the database.
exports.delete = async (req, res) => {
  try {
    const product = await db.product.findByPk(req.params.pid);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    await product.destroy();
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ error: "An error occurred while deleting the product" });
  }
};

