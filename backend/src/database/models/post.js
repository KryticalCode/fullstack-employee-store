module.exports = (sequelize, DataTypes) =>
  sequelize.define("post", {
    post_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    email: {
        type: DataTypes.STRING(32),
        references: {
          model: 'users',
          key: 'email'
        },
        allowNull: false
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    text: {
        type: DataTypes.STRING(1024),
        allowNull: false
    },
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
  }, {
    timestamps: false
  });
