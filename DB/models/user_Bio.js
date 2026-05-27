const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const userbio = sequelize.define('userbio', {
  user_Id: {
    type: DataTypes.STRING,
    primaryKey: true,
    references: { model: 'Users', key: 'user_Id' }
  },
  title: { type: DataTypes.STRING, defaultValue: '' },
  interests: { type: DataTypes.TEXT, defaultValue: '' },
  hobbies: { type: DataTypes.TEXT, defaultValue: '' },
  location: { type: DataTypes.STRING, defaultValue: '' },
  website: { type: DataTypes.STRING, defaultValue: '' }
});

module.exports = userbio;