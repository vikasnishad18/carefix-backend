module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define('Service', {
    name: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING },
    basePrice: { type: DataTypes.FLOAT, defaultValue: 0 },
    description: { type: DataTypes.TEXT }
  });
  return Service;
};
