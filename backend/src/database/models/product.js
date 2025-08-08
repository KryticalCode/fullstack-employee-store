module.exports = (sequelize, DataTypes) =>
  sequelize.define("product", {
    product_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(64),
      allowNull: false
    },
    description: {
        type: DataTypes.STRING(128),
        allowNull: false
    },
    weight: {
        type: DataTypes.STRING(32),
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    discounted_percent: {
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    image_url: {
        type: DataTypes.STRING(256),
        allowNull: false
    }

  }, {
    // Don't add the timestamp attributes (updatedAt, createdAt).
    timestamps: false
  });
