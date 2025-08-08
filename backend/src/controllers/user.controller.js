const db = require("../database");
const argon2 = require("argon2");

// Select all users from the database.
exports.all = async (req, res) => {
  const users = await db.user.findAll();

  res.json(users);
};

// Select one user from the database.
exports.one = async (req, res) => {
  const user = await db.user.findByPk(req.params.email);

  res.json(user);
};

// Select one user from the database if username and password are a match.
exports.login = async (req, res) => {
  const user = await db.user.findByPk(req.query.email);

  if(user === null || await argon2.verify(user.password_hash, req.query.password) === false)
    // Login failed.
    res.json(null);
  else
    res.json(user);
};

// Create a user and (empty) cart in the database v2
exports.create = async (req, res) => {
  try {
    console.log("Received request to create user:", req.body);
    const hash = await argon2.hash(req.body.password, { type: argon2.argon2id });
    
    console.log("Password hashed successfully");
    
    const user = await db.user.create({
      email: req.body.email,
      password_hash: hash,
      first_name: req.body.first_name,
      last_name: req.body.last_name
    });

    console.log("User created successfully:", user);

    // Create a cart for the user
    const cart = await db.cart.create({ userEmail: user.email });

    console.log("Cart created successfully:", cart);

    res.json(user);
  } catch (error) {
    console.error("Error occurred during user creation:", error);
    res.status(500).json({ message: error.message });
  }
};

// Had to seperate the email update from the rest of the user data update , it now works as intended
// Not sure if this is the best way to do it but it works for now
// My thought is that because email is a primary key, it can't be updated in the same way as the other fields and may need to be updated separately 
// to avoid conflicts with the primary key
exports.update = async (req, res) => {
  try {
    console.log("Email received for updating: ", req.params.email);

    const user = await db.user.findOne({ where: { email: req.params.email } });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const updatedData = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      // email: req.body.email, // Do not update email here
    };

    if (req.body.password) {
      updatedData.password_hash = await argon2.hash(req.body.password, { type: argon2.argon2id });
    }

    console.log("Updating user with data: ", updatedData);

    await user.update(updatedData);

    if (req.body.email && req.body.email !== req.params.email) {
      // Update the email separately
      await db.user.update(
        { email: req.body.email },
        { where: { email: req.params.email } }
      );
    }

    const updatedUser = await db.user.findOne({ where: { email: req.body.email || req.params.email } });

    res.json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "An error occurred while updating the user" });
  }
};

// Delete a user from the database.
exports.delete = async (req, res) => {
  try {
    const user = await db.user.findByPk(req.params.email);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    await user.destroy();
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ error: "An error occurred while deleting the user" });
  }
};

// Update user in the database - 1st Version
/*
exports.update = async (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, email, password } = req.body;
  const hash = await argon2.hash(password, { type: argon2.argon2id });

  try {
    const [updated] = await db.user.update({
      first_name,
      last_name,
      email,
      password_hash: hash
    }, {
      where: { id } // Use email as identifier as primary key
    });

    if (updated) {
      const updatedUser = await db.user.findByPk(id);
      res.status(200).json(updatedUser);
    } else {
      throw new Error("User not found");
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
*/

/* // Update a user in the database. 2nd Version , updates all fields except email in the database and localStorage ???
exports.update = async (req, res) => {
  try {
    console.log("Email recieved for updating: ", req.params.email);
    // const user = await db.user.findByPk(req.params.email);
    const user = await db.user.findOne({ where: { email: req.params.email } });


    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const updatedData = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      email: req.body.email,
    };

    if (req.body.password) {
      updatedData.password_hash = await argon2.hash(req.body.password, { type: argon2.argon2id });
    }

    console.log("Updated data: ", updatedData);

    await user.update(updatedData);

    res.json(user);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "An error occurred while updating the user" });
  }
}; */

// Create a user in the database. v1
/*
exports.create = async (req, res) => {
  const hash = await argon2.hash(req.body.password, { type: argon2.argon2id });
  
  const user = await db.user.create({
    email: req.body.email,
    password_hash: hash,
    first_name: req.body.first_name,
    last_name: req.body.last_name
  });

  res.json(user);
};
*/