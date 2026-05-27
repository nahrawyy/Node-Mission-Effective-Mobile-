const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Likes = sequelize.define('Likes', {
  like_Id: {
    type: DataTypes.STRING,
    primaryKey: true,
    
  },
  liker_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  liker_Username: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  postOwner_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  postOwner_Username: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  post_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'posts',
      key: 'post_Id'
    }
  }
}, {
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['liker_Id', 'post_Id']
    }
  ]
});

module.exports = Likes;