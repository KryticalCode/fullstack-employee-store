module.exports = (sequelize, DataTypes) =>
    sequelize.define("cart", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        userEmail: {
            type: DataTypes.STRING(32),
            allowNull: true,
            references: {
                model: 'users',
                key: 'email'
            }
        }
    }, {
        timestamps: false
    });
