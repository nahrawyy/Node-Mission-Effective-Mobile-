const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Block = sequelize.define('Block', {
  block_id: {
    type: DataTypes.STRING,
    primaryKey: true,
    
  },
  blocker_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  blocked_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },

  blocker_username: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'username'
    }
  },
  blocked_username: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'username'
    }
  },

  //////////////////////////////
  blockReason:{
    type: DataTypes.STRING,
    allowNull:true
  }
}, {
  timestamps: true,
  tableName: 'Blocks',
  indexes: [
    {
      unique: true,
      fields: ['blocker_Id', 'blocked_Id'],
      name: 'unique_active_block',
    },]
});

module.exports = Block;