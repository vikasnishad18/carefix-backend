module.exports = (sequelize, DataTypes) => {
  const ServiceRequest = sequelize.define('ServiceRequest', {
    type: { type: DataTypes.STRING, defaultValue: 'ONE_TIME' }, // ONE_TIME / SUBSCRIPTION / EMERGENCY
    status: { type: DataTypes.STRING, defaultValue: 'PENDING' }, // PENDING, ASSIGNED, IN_PROGRESS, COMPLETED, CANCELLED
    scheduledAt: { type: DataTypes.DATE, allowNull: true },
    address: { type: DataTypes.JSON, allowNull: true },
    pricing: { type: DataTypes.JSON, allowNull: true },
    notes: { type: DataTypes.TEXT, allowNull: true }
  });
  return ServiceRequest;
};
