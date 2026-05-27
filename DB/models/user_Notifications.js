const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const UserNotifications = sequelize.define('UserNotifications', {
  user_Id: {
    type: DataTypes.STRING,
    primaryKey: true,
    references: { model: 'Users', key: 'user_Id' }
  },
  notify_messages: { type: DataTypes.BOOLEAN, defaultValue: true },
  notify_likes: { type: DataTypes.BOOLEAN, defaultValue: true },
  notify_followers: { type: DataTypes.BOOLEAN, defaultValue: false },
  notify_comments: { type: DataTypes.BOOLEAN, defaultValue: false },
  notify_visits: { type: DataTypes.BOOLEAN, defaultValue: false },
  notify_blocked: { type: DataTypes.BOOLEAN, defaultValue: false },
  quiet_mode: { type: DataTypes.BOOLEAN, defaultValue: false }
});

module.exports = UserNotifications;