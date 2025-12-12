const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    logging: false
  }
);

const db = { Sequelize, sequelize };

db.User = require('./user')(sequelize, DataTypes);
db.Service = require('./service')(sequelize, DataTypes);
db.ServiceRequest = require('./servicerequest')(sequelize, DataTypes);

// associations
db.User.hasMany(db.ServiceRequest, { foreignKey: 'userId' });
db.ServiceRequest.belongsTo(db.User, { foreignKey: 'userId' });

db.User.hasMany(db.ServiceRequest, { foreignKey: 'providerId' });
db.ServiceRequest.belongsTo(db.User, { as: 'provider', foreignKey: 'providerId' });

db.Service.hasMany(db.ServiceRequest, { foreignKey: 'serviceId' });
db.ServiceRequest.belongsTo(db.Service, { foreignKey: 'serviceId' });

module.exports = db;
