const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Likes = require('./likes');

const Post = sequelize.define('Post', {
  post_Id: {
    type: DataTypes.STRING,
    primaryKey: true,
    
  },
  user_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'users',
      key: 'user_Id'
    }
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: false
  },
  caption: {
    type: DataTypes.STRING,
    allowNull: true
  },
  Likes_count:{
    type:DataTypes.INTEGER,
    defaultValue: 0
  },
  comments_count:{
    type:DataTypes.INTEGER,
    defaultValue: 0
  },
  likes_state: {
    type: DataTypes.ENUM('hide', 'appear'),
    defaultValue: 'appear'
  },
  commants_state: {
    type: DataTypes.ENUM('block', 'available'),
    defaultValue: 'available'
  }
}, {
  timestamps: true,
  tableName: 'Posts'
  
});

module.exports = Post;