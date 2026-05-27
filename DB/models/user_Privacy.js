const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const UserSecurity = sequelize.define('UserSecurity', {
  user_Id: {
    type: DataTypes.STRING,
    primaryKey: true,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  private_account: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  two_factor_auth: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  login_alerts: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'user_security',
  timestamps: true
});

module.exports = UserSecurity;