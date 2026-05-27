const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Comment = sequelize.define('Comment', {
  comment_id: {
    type: DataTypes.STRING,
    primaryKey: true,
    
  },
  user_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  post_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'posts',
      key: 'post_Id'
    }
  },
  text: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  timestamps: true
});

module.exports = Comment;