const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Preference = sequelize.define('Preference', {
  user_Id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  theme: {
    type: DataTypes.ENUM('light', 'dark'),
    defaultValue: 'light'
  },
  language: {
    type: DataTypes.ENUM('en', 'ru'),
    defaultValue: 'en'
  }
}, {
  timestamps: false
});

module.exports = Preference;