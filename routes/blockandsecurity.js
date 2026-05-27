const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const protect = require('../back_end/middlewares/authMiddleware');
const Role = require('../back_end/middlewares/roleMiddleware');


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//================================================  Modeles  ========================================= //

const Block = require('../DB/models/blocks');
const Preference = require('../DB/models/Preference'); 
const UserBio = require('../DB/models/user_Bio');
const follow_request = require('../DB/models/follow_request');
const Notifications = require('../DB/models/notifications');
const UserNotifications = require('../DB/models/user_Notifications');
const UserSecurity = require('../DB/models/user_Privacy');
const Likes = require('../DB/models/likes');
const Post = require('../DB/models/posts');
const Comment = require('../DB/models/comments');
const target_users = require('../DB/models/target_user_profile');
const User = require('../DB/models/Users');
const AdminObstacles = require('../DB/models/AdminObstacles');

const Message = require('../DB/models/messages');



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  Get All Users For admin  ================================ //

router.get('/All_users', protect, Role(['admin']), async (req, res) => {
  try {
    const users = await User.findAll({
      where: { role: 'user' },
    }); 

    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'حدث خطأ في السيرفر أثناء جلب البيانات' });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  get each user Whole Data for admin  ============================ //

router.get('/Super_Fetch_All/:user_Id', protect, Role(['admin']), async (req, res) => {
  const { user_Id } = req.params;
  
  try {
    const superData = await User.findOne({
      where: { user_Id: user_Id },
      include: [
        { model: Preference, as: 'preferences' },
        { model: Post }, 
        { model: Comment, as: 'userComments' },
        { 
          model: Likes, 
          as: 'userLikes',
          include: [
            {
              model: Post,
              as: 'post', 
              include: [
                {
                  model: target_users,
                  as: 'postOwner',
                  attributes: ['user_Id', 'username', 'profileImg']
                }
              ]
            },
            {
              model: target_users,
              as: 'LikerProfile',
              attributes: ['user_Id','profileImg', 'username']
            }
          ]
        },
        { model: UserNotifications, as: 'notificationSettings' },
        
        { model: UserSecurity, as: 'privacySettings' },
        
        {
          model: Message,
          as: 'sentMessages',
          include: [
            {
              model: User,
              as: 'receiver',
              attributes: ['user_Id', 'username', 'profileImg']
            }
          ]
        },
        {
          model: Message,
          as: 'receivedMessages',
          include: [
            {
              model: User,
              as: 'sender',
              attributes: ['user_Id', 'username', 'profileImg']
            }
          ]
        },
        { model: UserBio, as: 'bio' },


        {
          model: target_users,
          as: 'profile', 
          include: [
            { 
              model: follow_request, 
              as: 'FollowStatus',
              include: [
                {
                  model: target_users,
                  as: 'senderProfile',
                  attributes: ['user_Id', 'profileImg', 'username']
                }
              ]
            },
            {
              model: follow_request,
              as: 'FollowingStatus', 
              include: [
                {
                  model: target_users,
                  as: 'receiverProfile', 
                  attributes: ['user_Id', 'profileImg', 'username'] 
                }
              ]
            },

            { 
              model: Block, 
              as: 'BlockedByMee',
              include: [
                {
                  model: target_users,
                  as: 'blockedUserProfilee',
                  attributes: ['user_Id', 'profileImg', 'username']
                }
              ]
            },
            { 
              model: Block, 
              as: 'BlockedMee',
              include: [
                {
                  model: target_users,
                  as: 'blockerUserProfilee',
                  attributes: ['user_Id', 'profileImg', 'username']
                }
              ]
            },
            { 
              model: Notifications, 
              as: 'receivedNotifications',
              include: [
                {
                  model: target_users,
                  as: 'sender',
                  attributes: ['user_Id', 'username', 'profileImg']
                }
              ]
            }
          ]
        }
      ]
    });

    if (!superData) {
      return res.status(404).json({ message: 'المستخدم غير موجود' });
    }


    res.status(200).json(superData);
    
  } catch (error) {
    console.error("خطأ الـ Sequelize الفعلي:", error); 
    res.status(500).json({ message: 'خطأ في الجلب المتداخل العارم', error: error.message });
  }
});




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  Block for normal user  ========================================= //


router.post('/block', protect, async (req, res) => {
  try {
    const blockerId = req.user.user_Id;
    const { target_blocked_username, reason } = req.body;

    if (!target_blocked_username) {
      return res.status(400).json({ success: false, message: 'target_blocked_username is required' });
    }

    const blockerUser = await target_users.findOne({
      where: { user_Id: blockerId }
    });

    if (!blockerUser) {
      return res.status(404).json({ success: false, message: 'Blocker user not found in target_users' });
    }

    const blockerUsername = blockerUser.username;

    const targetUser = await target_users.findOne({
      where: { username: target_blocked_username }
    });

    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'Target user not found' });
    }

    const blockedId = targetUser.user_Id;
    const blockedUsername = targetUser.username;

    if (blockerId === blockedId) {
      return res.status(400).json({ success: false, message: 'You cannot block yourself' });
    }

    const existingBlock = await Block.findOne({
      where: { blocker_Id: blockerId, blocked_Id: blockedId }
    });

    if (existingBlock) {
      return res.status(409).json({ success: false, message: 'User already blocked' });
    }

    const newBlock = await Block.create({
      block_id: uuidv4(),
      blocker_Id: blockerId,
      blocked_Id: blockedId,
      blocker_username: blockerUsername,
      blocked_username: blockedUsername,
      blockReason: reason || null
    });

    return res.status(201).json({
      success: true,
      message: 'User blocked successfully',
      block: {
        block_id: newBlock.block_id,
        blocked_username: newBlock.blocked_username,
        reason: newBlock.blockReason || null
      }
    });

  } catch (error) {
    console.error('❌ Block Error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==============================  Admin blocks and restricting user  ================================= //

router.post('/admin/restrict_user', protect, Role(['admin']), async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        msg: 'صلاحيات غير كافية، هذا الإجراء مخصص لمشرفي النظام فقط.' 
      });
    }

    const { 
      username, 
      reason, 
      expiresAt, 
      can_create_posts, 
      can_comment, 
      can_send_messages, 
      can_like, 
      shadow_banned 
    } = req.body;

    if (!username) {
      return res.status(400).json({ success: false, msg: 'اسم المستخدم المستهدف (Username) مطلوب.' });
    }
    if (!reason) {
      return res.status(400).json({ success: false, msg: 'يجب تدوين سبب إداري لتطبيق القيود.' });
    }

    const targetUser = await User.findOne({ 
      where: { username: username }
    });

    if (!targetUser) {
      return res.status(404).json({ 
        success: false, 
        msg: `❌ خطأ: لم يتم العثور على أي حساب مسجل باسم المستخدم @${username}` 
      });
    }

    const targetUserId = targetUser.user_Id;

    if (targetUserId === req.user.user_Id) {
      return res.status(400).json({ success: false, msg: 'لا يمكنك تطبيق قيود إدارية على حسابك الشخصي!' });
    }

    const existingRestriction = await AdminObstacles.findOne({
      where: { user_Id: targetUserId, is_active: true }
    });

    const restrictionFields = {
      user_Id: targetUserId,
      can_create_posts: !!can_create_posts,
      can_comment: !!can_comment,
      can_send_messages: !!can_send_messages,
      can_like: !!can_like,
      shadow_banned: !!shadow_banned,
      restricted_by: req.user.user_Id,
      restricted_by_role: req.user.role,
      reason: reason,
      expires_at: expiresAt ? new Date(expiresAt) : null, 
      is_active: true
    };

    if (existingRestriction) {
      await existingRestriction.update(restrictionFields);
      return res.status(200).json({
        success: true,
        msg: `تم تحديث القيود الإدارية لحساب @${username} بنجاح.`
      });
    } else {
      await AdminObstacles.create({
        restriction_id: crypto.randomUUID(), 
        ...restrictionFields
      });
      return res.status(201).json({
        success: true,
        msg: `تم تطبيق القيود الإدارية الجديدة على حساب @${username} بنجاح.`
      });
    }

  } catch (error) {
    console.error('❌ Error in admin restrict_user route:', error);
    return res.status(500).json({ 
      success: false, 
      msg: 'حدث خطأ داخلي في الخادم أثناء معالجة وحفظ البيانات.' 
    });
  }
});



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==========================  get if the user has old Admin restrictions  ============================ //

router.get('/admin/get_user_restriction/:username', protect, Role(['admin']), async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ success: false, msg: 'صلاحيات غير كافية!' });
    }

    const { username } = req.params;

    const targetUser = await User.findOne({ where: { username: username } });
    if (!targetUser) {
      return res.status(404).json({ success: false, msg: 'المستخدم غير موجود.' });
    }

    const restriction = await AdminObstacles.findOne({
      where: { user_Id: targetUser.user_Id }
    });

    if (!restriction) {
      return res.status(200).json({
        success: true,
        exists: false,
        data: {
          can_create_posts: true,
          can_comment: true,
          can_send_messages: true,
          can_like: true,
          shadow_banned: false,
          reason: '',
          expires_at: null
        }
      });
    }

    return res.status(200).json({
      success: true,
      exists: true,
      data: restriction
    });

  } catch (error) {
    console.error('❌ Error in get_user_restriction:', error);
    return res.status(500).json({ success: false, msg: 'حدث خطأ في الخادم.' });
  }
});


module.exports = router;