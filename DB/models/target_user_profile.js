const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const target_users = sequelize.define('target_users', {
  user_Id:{
    type: DataTypes.STRING,
    primaryKey: true
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  username: {
    type: DataTypes.STRING,
    unique: true, // يمنع تكرار الاسم نهائياً
    allowNull: false
  },
  followersCount: {
    type: DataTypes.INTEGER,
    defaultValue:0
    
  },
  followingCount: {
    type: DataTypes.INTEGER,
    defaultValue:0
  },
  postsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user'
  },
  profileImg: {
    type: DataTypes.STRING
  }
});

module.exports = target_users;