const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const User_Restriction_By_Admin = sequelize.define('User_Restriction_By_Admin', {
  restriction_id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  
  user_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    },
  },
  
  can_create_posts: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    allowNull: false
  },
  
  can_comment: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    allowNull: false
  },
  
  can_send_messages: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    allowNull: false
  },
  
  can_like: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    allowNull: false
  },
  shadow_banned: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    allowNull: false
  },
  
  restricted_by: {
    type: DataTypes.STRING,
    allowNull: true,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  restricted_by_role: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: null 
  },
  
  reason: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  
  expires_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    allowNull: false
  }
}, {
  timestamps: true,
  tableName: 'User_Restriction_By_Admin',
  validate: {
    restrictedByAdminOnly() {
      if (this.restricted_by && this.restricted_by_role !== 'admin') {
        throw new Error('error in the authority');
      }
    }
  }
});

module.exports = User_Restriction_By_Admin;