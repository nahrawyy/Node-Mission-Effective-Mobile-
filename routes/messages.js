const express = require('express');
const router = express.Router();
const { Op, fn, col, literal } = require('sequelize');


const Message = require('../DB/models/messages');
const target_users = require('../DB/models/target_user_profile');
const Block_Users = require('../DB/models/blocks');

const protect = require('../back_end/middlewares/authMiddleware');
const restrict = require('../back_end/middlewares/admin_obstacles_middleware');
const block = require('../back_end/middlewares/blockMiddleware');


const crypto = require('crypto');
const getIO = (req) => req.app.get('socketio');





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================  Get conversations route =================================== //

router.get('/conversations', protect, async (req, res) => {
  const userId = req.user.user_Id;
  
  try {
    const currentUser = await target_users.findOne({
      where: { user_Id: userId },
      attributes: ['username']
    });

    if (!currentUser) {
      return res.status(404).json({ success: false, error: "المستخدم غير موجود" });
    }

    const currentUsername = currentUser.username;

    const conversations = await Message.findAll({
      where: { 
        [Op.or]: [
          { sender_username: currentUsername },
          { receiver_username: currentUsername }
        ]
      },
      attributes: [
        [literal(`CASE WHEN sender_username = '${currentUsername}' THEN receiver_username ELSE sender_username END`), 'chatPartnerUsername'],
        [fn('MAX', col('createdAt')), 'lastMessageTime']
      ],
      group: ['chatPartnerUsername'],
      order: [[literal('lastMessageTime'), 'DESC']]
    });

    const result = [];
    for (let conv of conversations) {
      const partnerUsername = conv.getDataValue('chatPartnerUsername');
      
      const partner = await target_users.findOne({
        where: { username: partnerUsername },
        attributes: ['username', ['profileImg', 'avatar'], 'firstName', 'lastName']
      });
      
      if (!partner) continue;

      const lastMessage = await Message.findOne({
        where: {
          [Op.or]: [ 
            { sender_username: currentUsername, receiver_username: partnerUsername },
            { sender_username: partnerUsername, receiver_username: currentUsername }
          ]
        },
        order: [['createdAt', 'DESC']],
        attributes: [['text', 'messageText'], 'createdAt', 'sender_username']
      });

      const unreadCount = await Message.count({
        where: { 
          sender_username: partnerUsername, 
          receiver_username: currentUsername, 
          isRead: false 
        }
      });

      result.push({ partner, lastMessage, unreadCount });
    }

    return res.json({ 
      success: true, 
      currentUserId: userId,
      currentUsername: currentUsername,
      data: result 
    });
  } catch (error) {
    console.error(`[Error] Conversations:`, error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// =======================================  get messages route  ====================================== //


router.get('/chat/:partnerUsername', protect, async (req, res) => {
  const senderId = req.user.user_Id;
  const { partnerUsername } = req.params;
  
  try {
    const currentUser = await target_users.findOne({
      where: { user_Id: senderId },
      attributes: ['username']
    });

    if (!currentUser) {
      return res.status(404).json({ success: false, error: "المستخدم غير موجود" });
    }

    const messages = await Message.findAndCountAll({
      where: {
        [Op.or]: [
          { sender_username: currentUser.username, receiver_username: partnerUsername },
          { sender_username: partnerUsername, receiver_username: currentUser.username }
        ]
      },
      attributes: ['message_Id', 'sender_username', 'receiver_username', 'text', 'isRead', 'createdAt'],
      order: [['createdAt', 'DESC']],
      limit: parseInt(req.query.limit) || 20,
      offset: parseInt(req.query.offset) || 0
    });

    const formattedMessages = messages.rows.map(msg => ({
      message_Id: msg.message_Id,
      sender_username: msg.sender_username,
      receiver_username: msg.receiver_username,
      messageText: msg.text,
      isRead: msg.isRead,
      createdAt: msg.createdAt
    }));


    return res.json({ success: true, data: formattedMessages.reverse(), total: messages.count });
  } catch (error) {
    console.error(`[Error] Fetch Chat:`, error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ===================================  send new message route  ====================================== //

router.post('/send', protect, block, restrict('send_message'), async (req, res) => {
  const senderId = req.user.user_Id;
  const { receiver_username, messageText } = req.body;

  if (!receiver_username || !messageText?.trim()) {
    return res.status(400).json({ success: false, error: "البيانات غير مكتملة" });
  }

  try {
    const sender = await target_users.findOne({
      where: { user_Id: senderId },
      attributes: ['username']
    });

    if (!sender) {
      return res.status(404).json({ success: false, error: "المرسل غير موجود" });
    }

    const receiver = await target_users.findOne({
      where: { username: receiver_username },
      attributes: ['user_Id', 'username']
    });

    if (!receiver) {
      return res.status(404).json({ success: false, error: "المستخدم غير موجود" });
    }

    if (sender.username === receiver_username) {
      return res.status(400).json({ success: false, error: "لا يمكنك إرسال رسالة لنفسك" });
    }

    const newMessage = await Message.create({
      message_Id: crypto.randomUUID(),
      sender_Id: senderId,
      receiver_Id: receiver.user_Id,
      sender_username: sender.username,
      receiver_username: receiver_username,
      text: messageText.trim()
    });

    const formattedMessage = {
      message_Id: newMessage.message_Id,
      sender_username: newMessage.sender_username,
      receiver_username: newMessage.receiver_username,
      messageText: newMessage.text,
      isRead: false,
      createdAt: newMessage.createdAt
    };

    const io = getIO(req);
    io.to(receiver.username).emit('receive_message', formattedMessage);

    return res.status(201).json({ success: true, data: formattedMessage });
  } catch (error) {
    console.error(`[Error] Send Message:`, error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// =================================  Update Read messages route  ==================================== //

router.put('/read/:partnerUsername', protect, block, async (req, res) => {
  const senderId = req.user.user_Id;
  const { partnerUsername } = req.params;

  try {
    const currentUser = await target_users.findOne({
      where: { user_Id: senderId },
      attributes: ['username']
    });

    if (!currentUser) {
      return res.status(404).json({ success: false, error: "المستخدم غير موجود" });
    }

    await Message.update(
      { isRead: true },
      { 
        where: { 
          sender_username: partnerUsername, 
          receiver_username: currentUser.username, 
          isRead: false 
        } 
      }
    );

    const partner = await target_users.findOne({
      where: { username: partnerUsername },
      attributes: ['user_Id']
    });

    if (partner) {
      getIO(req).to(partner.user_Id).emit('messages_read', { readerUsername: currentUser.username });
    }

    return res.json({ success: true });
  } catch (error) {
    console.error(`[Error] Mark Read:`, error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ========================================  Search Users Route  ===================================== //

router.get('/users_search', protect, async (req, res) => {
  const { query } = req.query;
  const currentUserId = req.user.user_Id;
  const currentUserRole = req.user.role;
  
  
  if (!query || query.trim() === '') {
    return res.json({ success: true, data: [] });
  }

  try {
    const currentUser = await target_users.findOne({
      where: { user_Id: currentUserId },
      attributes: ['username']
    });
    
    if (!currentUser) {
      return res.json({ success: true, data: [] });
    }
    
    const currentUsername = currentUser.username;
    
    const exclusionConditions = [
      { username: { [Op.ne]: currentUsername } }
    ];

    if (currentUserRole !== 'admin') {
      const blockedRecords = await Block_Users.findAll({
        where: {
          [Op.or]: [
            { blocker_Id: currentUserId },
            { blocked_Id: currentUserId }
          ]
        },
        attributes: ['blocker_Id', 'blocked_Id']
      });
      
      const blockedUserIds = blockedRecords.map(record => {
        return record.blocker_Id === currentUserId ? record.blocked_Id : record.blocker_Id;
      });

      if (blockedUserIds.length > 0) {
        exclusionConditions.push({ user_Id: { [Op.notIn]: blockedUserIds } });
      }
    } else {
      console.log(`[Search] 👑 User role is admin. SKIPPED block records.`);
    }
    
    const users = await target_users.findAll({
      where: {
        [Op.and]: [
          {
            [Op.or]: [
              { username: { [Op.like]: `%${query}%` } },
              { firstName: { [Op.like]: `%${query}%` } },
              { lastName: { [Op.like]: `%${query}%` } }
            ]
          },
          ...exclusionConditions
        ]
      },
      attributes: ['user_Id', 'username', 'profileImg', 'firstName', 'lastName'],
      limit: 10
    });
    
    const formattedUsers = users.map(user => ({
      user_Id: user.user_Id, 
      username: user.username,
      avatar: user.profileImg, 
      firstName: user.firstName,
      lastName: user.lastName
    }));
    
    return res.json({ success: true, data: formattedUsers });
  } catch (error) {
    console.error(`[Error] User Search:`, error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
});


module.exports = router;