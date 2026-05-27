// models/Notification.js
const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Notification = sequelize.define('Notification', {
  notification_Id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  receiver_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  sender_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  actionType: {
    type: DataTypes.ENUM('message', 'like', 'follower', 'visit', 'blocked', 'comment'),
    allowNull: false
  },
  action_Id: {
    type: DataTypes.STRING,
    allowNull: false
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  notify_show:{
    type: DataTypes.ENUM('hidden', 'show'),
    defaultValue: 'hidden',
    allowNull: false
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

module.exports = Notification;