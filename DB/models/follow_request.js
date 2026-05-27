const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const follow_request = sequelize.define('follow_request', {
  Request_id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  sender_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: { model: 'Users', key: 'user_Id' }
  },
  receiver_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: { model: 'Users', key: 'user_Id' }
  },
  status: {
    type: DataTypes.ENUM('pending', 'accepted', 'rejected','ignored','cancelled'),
    defaultValue: 'pending'
  }
});

module.exports = follow_request;