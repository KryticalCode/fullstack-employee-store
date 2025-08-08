const { Sequelize, DataTypes } = require("sequelize");
const config = require("./config.js");
const argon2 = require("argon2");

const db = {
  Op: Sequelize.Op
};

// Create Sequelize.
db.sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
  host: config.HOST,
  dialect: config.DIALECT,
  logging: console.log // enable logging of SQL statements, comment as needed
});

// Include models.
db.user = require("./models/user.js")(db.sequelize, DataTypes);
db.post = require("./models/post.js")(db.sequelize, DataTypes);
db.product = require("./models/product.js")(db.sequelize, DataTypes);
db.cart = require("./models/cart.js")(db.sequelize, DataTypes);
db.cart_product = require("./models/cart_product.js")(db.sequelize, DataTypes);

// Define associations. v2
db.post.belongsTo(db.user, { foreignKey: { name: "email", allowNull: false } });
db.user.hasOne(db.cart, { foreignKey: 'userEmail' }); // A user can have one cart
db.cart.belongsTo(db.user, { foreignKey: 'userEmail' }); // A cart belongs to one user

db.cart.belongsToMany(db.product, { through: db.cart_product, foreignKey: 'cart_id' }); // A cart can have many products
db.product.belongsToMany(db.cart, { through: db.cart_product, foreignKey: 'product_id' }); // A product can be in many carts

db.product.hasMany(db.cart_product, { foreignKey: 'product_id' }); // A product can be in many cart_products
db.cart_product.belongsTo(db.product, { foreignKey: 'product_id' }); // A cart_product belongs to one product
db.cart_product.belongsTo(db.cart, { foreignKey: 'cart_id' }); // A cart_product belongs to one cart

// Include a sync option with seed data logic included.
db.sync = async () => {
  // Sync schema.
  await db.sequelize.sync();

  // Can sync with force if the schema has become out of date - note that syncing with force is a destructive operation.
  // await db.sequelize.sync({ force: true });

  // await db.product.sync( {force: true }) // Uncomment to force sync the product table
  await seedData();
};

async function seedData() {
  const user_count = await db.user.count();

  // Only seed data if necessary.
  if (user_count === 0) {
    console.log("Seeding initial users...");

    const hash1 = await argon2.hash("abc123", { type: argon2.argon2id });
    await db.user.create({ email: "test1@gmail.com", password_hash: hash1, first_name: "Matthew", last_name: "C" });

    const hash2 = await argon2.hash("def456", { type: argon2.argon2id });
    await db.user.create({ email: "test2@gmail.com", password_hash: hash2, first_name: "Samuel", last_name: "L" });

    // Seed data for 2 pre-defined email addresses with 2 empty carts for each
    const user1 = await db.user.findOne({ where: { email: "test1@gmail.com" } });
    const user2 = await db.user.findOne({ where: { email: "test2@gmail.com" } });

    // Create carts for each user
    if (user1) {
      await db.cart.create({ userEmail: user1.email });
      console.log("Cart created for user: test1@gmail.com");
    }

    if (user2) {
      await db.cart.create({ userEmail: user2.email });
      console.log("Cart created for user: test2@gmail.com");
    }
  }

  const products_count = await db.product.count();

  if (products_count === 0) {
    console.log("Seeding initial products...");

    await db.product.bulkCreate([
      { name: "Capsicums", description: "Red Capsicums", weight: "250g", price: 7.5, discounted_percent: 10.0, image_url: "Capsicum.jpg" },
      { name: "Carrots", description: "Imperator Carrots", weight: "500g", price: 7.0, discounted_percent: 0.0, image_url: "Carrot.jpg" },
      { name: "Corn", description: "Sweet Corn", weight: "200g", price: 5.0, discounted_percent: 0.0, image_url: "Corn.jpg" },
      { name: "Cucumbers", description: "Lebanese Cucumber", weight: "250g", price: 5.0, discounted_percent: 0.0, image_url: "Cucumber.jpg" },
      { name: "Lettuces", description: "Ice Berg Lettuce", weight: "300g", price: 6.5, discounted_percent: 0.0, image_url: "Lettuce.jpg" },
      { name: "Mushrooms", description: "White Button Mushrooms", weight: "250g", price: 6.75, discounted_percent: 15.0, image_url: "Mushroom.jpg" },
      { name: "Onions", description: "Brown Onions", weight: "1kg", price: 9.0, discounted_percent: 0.0, image_url: "Onion.jpg" },
      { name: "Potatoes", description: "Russet Potatoes", weight: "1kg", price: 8.5, discounted_percent: 35.0, image_url: "Potato.jpg" },
      { name: "Tomatoes", description: "Truss Tomatoes", weight: "500g", price: 11.0, discounted_percent: 0.0, image_url: "Tomato.jpg" },
      { name: "Zucchini", description: "Classic Green Zucchini", weight: "250g", price: 6.0, discounted_percent: 5.0, image_url: "Zucchini.jpg" }
    ]);
    console.log("Initial products seeded.");
  }
}

module.exports = db;