const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Message = sequelize.define('Message', {
  message_Id: {
    type: DataTypes.STRING,
    primaryKey: true,
    
  },
  sender_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  receiver_Id: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'user_Id'
    }
  },
  sender_username: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'username'
    }
  },
  receiver_username: {
    type: DataTypes.STRING,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'username'
    }
  },
  text: {
    type: DataTypes.STRING,
    allowNull: false
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  timestamps: true,
  indexes: [
    // 1. للبحث السريع عن المحادثات بين مستخدمين
    {
      name: 'messages_conversation_idx',
      fields: ['sender_Id', 'receiver_Id']
    },
    // 2. للبحث عن الرسائل غير المقروءة لمستخدم معين
    {
      name: 'messages_unread_idx',
      fields: ['receiver_Id', 'isRead']
    },
    // 3. لترتيب الرسائل حسب الوقت (للـ pagination)
    {
      name: 'messages_createdAt_idx',
      fields: ['createdAt']
    },
    // 4. مركب لسرعة جلب المحادثات مع الترتيب
    {
      name: 'messages_conversation_time_idx',
      fields: ['sender_Id', 'receiver_Id', 'createdAt']
    }
  ]
});

module.exports = Message;