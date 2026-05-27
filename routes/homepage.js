const express = require('express');
const router = express.Router();
const upload = require('./uploads');
const { Sequelize, Op } = require('sequelize');

const protect = require('../back_end/middlewares/authMiddleware');
const block = require('../back_end/middlewares/blockMiddleware');
const restrict = require('../back_end/middlewares/admin_obstacles_middleware');

const getIO = (req) => req.app.get('socketio');

const Post = require('../DB/models/posts');
const Comment = require('../DB/models/comments');

const Likes = require('../DB/models/likes');
const User = require('../DB/models/Users');
const UserBio = require('../DB/models/user_Bio');

const Preference =  require('../DB/models/Preference');


const Notifications = require('../DB/models/notifications');


const UserNotifications = require('../DB/models/user_Notifications');
const UserSecurity = require('../DB/models/user_Privacy');

const follow_request = require('../DB/models/follow_request');
const Block_Users = require('../DB/models/blocks');


const { v4: uuidv4 } = require('uuid');
const target_users = require('../DB/models/target_user_profile');




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ========================================== varify ================================================= //

router.get('/verify', protect, async (req, res) => {
  try {
    const userId = req.user.user_Id; 

    const user = await User.findOne({ where: { user_Id: userId } });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const userBio = await UserBio.findOne({ 
      where: { user_Id: userId },
      attributes: ['title', 'interests', 'hobbies', 'location', 'website']
    });

    const userProfile = await target_users.findOne({ 
      where: { user_Id: userId },
      attributes: ['followersCount','followingCount','postsCount']
    });


    const posts = await Post.findAll({
      where: { user_Id: userId },
      attributes: ['post_Id', 'imageUrl', 'caption', 'Likes_count', 'comments_count', 'likes_state', 'commants_state', 'createdAt'],
      include: [
        {
          model: Likes,
          as: 'postLikes',
          attributes: ['like_Id', 'liker_Username', 'createdAt'],  
          include: [
            {
              model: User,
              as: 'liker', 
              attributes: ['username', 'firstName', 'lastName', 'profileImg']
            }
          ]
        },
        {
          model: Comment,
          as: 'postComments',
          attributes: ['comment_id', 'text', 'createdAt'],
          include: [
            {
              model: User,
              as: 'commenter',  
              attributes: ['username', 'firstName', 'lastName', 'profileImg']
            }
          ]
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: 20
    });

    const formattedPosts = posts.map(post => {
      const postData = post.get({ plain: true });
      
      return {
        post_Id: postData.post_Id,
        imageUrl: postData.imageUrl,
        caption: postData.caption,
        Likes_count: postData.Likes_count,
        comments_count: postData.comments_count,
        likes_state: postData.likes_state,
        commants_state: postData.commants_state,
        createdAt: postData.createdAt,
        likes: postData.postLikes || [],
        comments: postData.postComments || []
      };
    });


    const bioData = {
      title: userBio?.title || '',
      interests: userBio?.interests || '',
      hobbies: userBio?.hobbies || '',
      location: userBio?.location || '',
      website: userBio?.website || '',
      bio: userBio?.bio || ''
    };

    res.status(200).json({
      success: true,
      user: {
        user_Id: userId,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        profileImg: user.profileImg,
        role: user.role,

        followersCount: userProfile.followersCount || 0,
        followingCount: userProfile.followingCount || 0,

        bio: bioData,

        posts: formattedPosts
      }
    });
  } catch (error) {
    console.error("Error in /verify:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ========================================== notifications part ===================================== //
// --------------------------------------- update-notifications -------------------------------------- //

router.put('/update-notifications', protect, async (req, res) => {
  try {
    if (req.body.quiet_mode === true) {
      await UserNotifications.upsert({
        user_Id: req.user.user_Id,
        notify_messages: false,
        notify_likes: false,
        notify_followers: false,
        notify_comments: false,
        notify_tags: false,
        notify_visits: false,
        notify_blocked: false,
        quiet_mode: true
      });
      
      return res.status(200).json({
        success: true,
        message: '🔕 تم تفعيل الوضع الهادئ، جميع الإشعارات متوقفة'
      });
    }
    
    await UserNotifications.upsert({
      user_Id: req.user.user_Id,
      notify_messages: req.body.notify_messages,
      notify_likes: req.body.notify_likes,
      notify_followers: req.body.notify_followers,
      notify_comments: req.body.notify_comments,
      notify_tags: req.body.notify_tags,
      notify_visits: req.body.notify_visits,
      notify_blocked: req.body.notify_blocked,
      quiet_mode: false
    });
    
    res.status(200).json({
      success: true,
      message: '✅ تم حفظ تفضيلات الإشعارات بنجاح'
    });
  } catch (error) {
    console.error('Error updating notifications:', error);
    res.status(500).json({
      success: false,
      message: '❌ خطأ في حفظ إعدادات الإشعارات'
    });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// -------------------------------------notifications settings --------------------------------------- //

const notifications = async (req, res, next) => {
  try {

   

    const targetUserId = req.targetUserId;
    const notificationType = req.notificationType;

    if (!targetUserId || !notificationType) {
      req.canNotify = false;
      return next();
    }

    const settings = await UserNotifications.findOne({
      where: { user_Id: targetUserId }
    });


    if (!settings) {
      req.canNotify = false;
      return next();
    }


    switch (notificationType) {
      case 'like':
        req.canNotify = settings.notify_likes;
        break;

      case 'message':
        req.canNotify = settings.notify_messages;
        break;

      case 'follower':
        req.canNotify = settings.notify_followers;
        break;

      case 'tag':
        req.canNotify = settings.notify_tags;
        break;

      case 'visit':
        req.canNotify = settings.notify_visits;
        break;

      case 'blocked':
        req.canNotify = settings.notify_blocked;
        break;

      default:
        req.canNotify = false;
    }


    next();

  } catch (error) {
    console.error("🔥 notifications middleware ERROR:", error);
    req.canNotify = false;
    next();
  }
};




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ====================================  Create notifications Function =============================== //

async function createNotification({ receiver_Id, actionType, sender_Id, action_Id, notify_show, io }) {
  try {

    if (receiver_Id === sender_Id) {
      return null;
    }

    const blockExists = await Block_Users.findOne({
      where: {
        [Op.or]: [
          { blocker_Id: sender_Id, blocked_Id: receiver_Id },
          { blocker_Id: receiver_Id, blocked_Id: sender_Id }
        ]
      }
    });

    if (blockExists) {
      return null;
    }



    if (actionType === 'follower' ) {
      await Notifications.destroy({
        where: {
          actionType: actionType,
          sender_Id: sender_Id,
          receiver_Id: receiver_Id,
        }
      });
    }

    if ( actionType === 'like') {
      await Notifications.destroy({
        where: {
          actionType: actionType,
          sender_Id: sender_Id,
          receiver_Id: receiver_Id,
          action_Id: action_Id
        }
      });
    }



    const notification = await Notifications.create({
      notification_Id: uuidv4(),
      receiver_Id,
      actionType,
      sender_Id,
      action_Id,
      notify_show,
      isRead: false
    });


    if (io) {
      const sender = await target_users.findOne({
        where: { user_Id: sender_Id },
        attributes: ['username', 'profileImg', 'firstName', 'lastName']
      });

      const receiver = await target_users.findOne({
        where: { user_Id: receiver_Id },
        attributes: ['username']
      });

      if (!receiver) {
        return notification;
      }

      const receiverUsername = receiver.username;

      const notificationData = {
        notification_Id: notification.notification_Id,
        actionType: actionType,
        action_Id: action_Id,
        isRead: false,
        createdAt: notification.createdAt,
        sender_Username: sender?.username || 'مستخدم',
        senderName: sender ? `${sender.firstName} ${sender.lastName}` : 'مستخدم',
        senderAvatar: sender?.profileImg ? '/' + sender.profileImg : '/default-avatar.png'
      };

      io.to(receiverUsername).emit('receive_notification', notificationData);
      
      const unreadCount = await Notifications.count({
        where: { receiver_Id: receiver_Id, isRead: false }
      });
      io.to(receiverUsername).emit('unread_count_update', { unreadCount });
    }

    return notification;

  } catch (error) {
    console.error("🔥 createNotification ERROR:", error);
    return null;
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ========================================== Create Post ============================================ //

router.post('/create_post',protect, restrict('create_post') , upload.single('image'), async (req, res) => {

  const user_Id = req.user.user_Id;
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'الرجاء اختيار صورة' });
    }

    const {caption, likes_state, commants_state } = req.body;

    const postPath = req.file.path.replace(/\\/g, '/');

    const newPost = await Post.create({
      post_Id: uuidv4(),
      user_Id: user_Id,
      imageUrl: postPath, 
      caption: caption,
      likes_state: likes_state,
      commants_state: commants_state
    });

    await target_users.increment('postsCount', { by: 1, where: { user_Id: user_Id } });

    res.status(201).json({ success: true, post: newPost });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
});






//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================== Get Posts for Home Page ================================== //

router.get('/all', protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
    const currentUserId = req.user.user_Id;

    const blockedRecords = await Block_Users.findAll({
      where: {
        [Op.or]: [
          { blocker_Id: currentUserId },
          { blocked_Id: currentUserId }
        ]
      },
      attributes: ['blocker_Id', 'blocked_Id'],
      raw: true
    });

    const blockedUserIds = new Set();
    blockedRecords.forEach(record => {
      if (record.blocker_Id !== currentUserId) blockedUserIds.add(record.blocker_Id);
      if (record.blocked_Id !== currentUserId) blockedUserIds.add(record.blocked_Id);
    });

    const excludedUserIds = Array.from(blockedUserIds);

    const postWhereCondition = {};
    
    if (excludedUserIds.length > 0) {
      postWhereCondition.user_Id = {
        [Op.notIn]: excludedUserIds
      };
    }

    const { rows: posts, count: totalPosts } = await Post.findAndCountAll({
      where: postWhereCondition,
      limit: limit,
      offset: offset,
      order: [['createdAt', 'DESC']],
      distinct: true, 
      include: [
        {
          model: User,
          attributes: ['firstName', 'lastName', 'profileImg', 'username']
        },
        {
          model: Likes,
          as: 'postLikes',
          include: [
            {
              model: target_users,
              as: 'LikerProfile',
              attributes: ['user_Id', 'username', 'profileImg', 'firstName', 'lastName'],
              include: [
                {
                  model: follow_request,
                  as: 'FollowStatus',
                  where: { sender_Id: currentUserId },
                  required: false, 
                  attributes: ['status', 'Request_id']
                },
                {
                  model: Block_Users,
                  as: 'BlockedByMe',
                  where: { blocker_Id: currentUserId },
                  required: false,
                  attributes: ['block_id']
                },
                {
                  model: Block_Users,
                  as: 'BlockedMe',
                  where: { blocked_Id: currentUserId },
                  required: false,
                  attributes: ['block_id']
                }
              ]
            }
          ]
        }
      ]
    });

    const formattedPosts = posts.map(post => {
      const postData = post.get({ plain: true }); 
      return {
        ...postData,
        likeCount: postData.postLikes ? postData.postLikes.length : 0,
        isLiked: postData.postLikes ? postData.postLikes.some(l => l.liker_Id === currentUserId) : false
      };
    });

    res.status(200).json({ 
      success: true, 
      data: formattedPosts,
      hasMore: offset + posts.length < totalPosts 
    });

  } catch (error) {
    console.error("DEBUG SERVER ERROR:", error); 
    res.status(500).json({ success: false, message: error.message });
  }
});






//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================= Likes toggle ============================================== //

router.post('/toggle', protect, restrict('like') , async (req, res, next) => {
  try {
    const { postOwner_Username } = req.body;

    if (!postOwner_Username) {
      return res.status(400).json({ success: false, message: 'اسم مستخدم صاحب المنشور مطلوب' });
    }

    const postOwner = await target_users.findOne({
      where: { username: postOwner_Username }
    });

    if (!postOwner) {
      return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
    }

    req.body.targetUserId = postOwner.user_Id;
    req.body.username = postOwner_Username;
    
    req.targetUserId = postOwner.user_Id;
    req.notificationType = 'like';

    next();
  } catch (error) {
    console.error('❌ Error in intermediate middleware:', error);
    return res.status(500).json({ success: false, message: 'Server Error' });
  }
}, block, notifications, async (req, res) => {
  try {
    const { post_Id, postOwner_Username } = req.body;
    const liker_Id = req.user.user_Id;

    const postOwner_Id = req.targetUserId;


    const liker = await target_users.findOne({
      where: { user_Id: liker_Id },
      attributes: ['username']
    });

    if (!liker) {
      return res.status(404).json({ success: false, message: 'Liker not found' });
    }

    const liker_Username = liker.username;

    const existingLike = await Likes.findOne({
      where: { liker_Id, post_Id }
    });

    if (existingLike) {
      await existingLike.destroy();
      await Post.update(
        {
          Likes_count: Sequelize.literal(`CASE WHEN Likes_count - 1 < 0 THEN 0 ELSE Likes_count - 1 END`)
        },
        {
          where: { post_Id },
          silent: true
        }
      );

      return res.status(200).json({ success: true, message: 'Unliked', liked: false });
    } else {
      await Likes.create({
        like_Id: uuidv4(),
        liker_Id,
        postOwner_Id,
        liker_Username,
        postOwner_Username,
        post_Id
      });

      await Post.update(
        { Likes_count: Sequelize.literal('Likes_count + 1') },
        { where: { post_Id }, silent: true }
      );
      if (req.canNotify) {
        const io = getIO(req);

        await createNotification({
          receiver_Id: postOwner_Id,
          actionType: 'like',
          sender_Id: liker_Id,
          action_Id: post_Id,
          notify_show: 'show',
          io: io
        });
      }

      return res.status(201).json({ success: true, message: 'Liked', liked: true });
    }
  } catch (error) {
    console.error('❌ Like Toggle Error:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ===================================== Get User_Data by Username =================================== //

router.get('/profile/:username', protect, block, async (req, res) => {
  try {
    const username = req.params.username;
    const currentUserId = req.user.user_Id;

    const target_user_profile = await target_users.findOne({
      where: { username: username }
    });

    if (!target_user_profile) {
      return res.status(404).json({ message: 'User not found' });
    }



    const isFollowing = await follow_request.findOne({
      where: {
        sender_Id: currentUserId,
        receiver_Id: target_user_profile.user_Id,
        status: 'accepted'
      }
    });

    const isFollowedBy = await follow_request.findOne({
      where: {
        sender_Id: target_user_profile.user_Id,
        receiver_Id: currentUserId,
        status: 'accepted'
      }
    });



    const userBio = await UserBio.findOne({ 
      where: { user_Id: target_user_profile.user_Id },
      attributes: ['title', 'interests', 'hobbies', 'location', 'website']
    });

    const bioData = {
      title: userBio?.title || '',
      interests: userBio?.interests || '',
      hobbies: userBio?.hobbies || '',
      location: userBio?.location || '',
      website: userBio?.website || '',
    };

    const posts = await Post.findAll({
      where: { user_Id: target_user_profile.user_Id },
      attributes: ['post_Id', 'imageUrl', 'Likes_count', 'comments_count', 'caption', 'likes_state', 'commants_state', 'createdAt'],
      include: [
        {
          model: Likes,
          as: 'postLikes',
          attributes: ['like_Id', 'liker_Username', 'createdAt'],  
          include: [
            {
              model: User,
              as: 'liker',  
              attributes: ['username', 'firstName', 'lastName', 'profileImg']
            }
          ]
        },
        {
          model: Comment,
          as: 'postComments',
          attributes: ['comment_id', 'text', 'createdAt'],
          include: [
            {
              model: User,
              as: 'commenter', 
              attributes: ['username', 'firstName', 'lastName', 'profileImg']
            }
          ]
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: 20
    });

    const formattedPosts = posts.map(post => {
      const postData = post.get({ plain: true });
      
      return {
        post_Id: postData.post_Id,
        imageUrl: postData.imageUrl,
        caption: postData.caption,
        Likes_count: postData.Likes_count,
        comments_count: postData.comments_count,
        likes_state: postData.likes_state,
        commants_state: postData.commants_state,
        createdAt: postData.createdAt,
        likes: postData.postLikes || [],
        comments: postData.postComments || []
      };
    });

    res.json({
      username: target_user_profile.username,
      firstName: target_user_profile.firstName, 
      lastName: target_user_profile.lastName,
      avatar: target_user_profile.profileImg || 'default.png',
      followersCount: target_user_profile.followersCount || 0,
      followingCount: target_user_profile.followingCount || 0,
      postsCount: target_user_profile.postsCount || 0,
      role: target_user_profile.role || 'user',
      posts: formattedPosts,
      bio: bioData,
      isFollowing: !!isFollowing,  
      isFollowedBy: !!isFollowedBy 
    });

  } catch (error) {
    console.error('Profile Error:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Internal Server Error' 
    });
  }
});


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//// ========================================= Friendship Routes ===================================== //

router.post('/send-follow/:username', protect, block , async (req, res) => {
  try {
    const senderId = req.user.user_Id;
    const receiverUsername = req.params.username;

    const receiver = await User.findOne({ where: { username: receiverUsername } });
    if (!receiver) return res.status(404).json({ msg: "المستخدم غير موجود" });

    const receiverId = receiver.user_Id;
    if (senderId === receiverId) return res.status(400).json({ msg: "لا يمكنك متابعة نفسك" });

    const existingFollow = await follow_request .findOne({
      where: { sender_Id: senderId, receiver_Id: receiverId, status: 'accepted' }
    });

    if (existingFollow) {
      await follow_request.destroy({ where: { sender_Id: senderId, receiver_Id: receiverId } });

      // تحديث عداد المتابعات للمرسل
      await target_users.update(
        {
          followingCount: Sequelize.literal(`CASE WHEN followingCount - 1 < 0 THEN 0 ELSE followingCount - 1 END`)
        },
        { 
          where: { user_Id: senderId }, 
          silent: true 
        }
      );

      // تحديث عداد المتابعين للمستقبل
      await target_users.update(
        {
          followersCount: Sequelize.literal(`CASE WHEN followersCount - 1 < 0 THEN 0 ELSE followersCount - 1 END`)
        },
        { 
          where: { user_Id: receiverId }, 
          silent: true 
        }
      );


      return res.status(201).json({ success: true, action: 'unfollowed', msg: "تم إلغاء المتابعة" });
    } else {

      const newFollow = await follow_request.create({
        Request_id: uuidv4(),
        sender_Id: senderId,
        receiver_Id: receiverId,
        status: 'accepted'
      });
      
      await target_users.update(
        { followingCount: Sequelize.literal('followingCount + 1') },
        { where: { user_Id: senderId }, silent: true }
      );

      await target_users.update(
        { followersCount: Sequelize.literal('followersCount + 1') },
        { where: { user_Id: receiverId }, silent: true }
      );
      
      const io = getIO(req);
      await createNotification({
        receiver_Id: receiverId,
        actionType: 'follower',
        sender_Id: senderId,
        action_Id: newFollow.Request_id,
        notify_show: 'show',
        io: io
      });


      return res.status(200).json({ success: true, action: 'followed', msg: "تمت المتابعة" });
    }
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ success: false, msg: "خطأ في السيرفر" });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//===================================== manual Get Notifications Route  ============================== //

router.get('/notifications', protect, async (req, res) => {
  try {
    const userId = req.user.user_Id;
    const io = getIO(req);

    const notifications = await Notifications.findAll({
      where: { receiver_Id: userId , notify_show:'show' },
      include: [{
        model: target_users,
        as: 'sender',
        attributes: ['username', 'profileImg', 'firstName', 'lastName']
      }],
      order: [['createdAt', 'DESC']],
      limit: 50
    });

    const unreadCount = await Notifications.count({
      where: { receiver_Id: userId, isRead: false }
    });

    const formattedNotifications = notifications.map(notif => ({
      notification_Id: notif.notification_Id,
      receiver_Id: notif.receiver_Id,
      actionType: notif.actionType,
      action_Id: notif.action_Id,
      isRead: notif.isRead,
      createdAt: notif.createdAt,
      sender_Username: notif.sender?.username || 'مستخدم',
      senderName: notif.sender ? `${notif.sender.firstName} ${notif.sender.lastName}` : 'مستخدم',
      senderAvatar: notif.sender?.profileImg ? '/' + notif.sender.profileImg : '/default-avatar.png'
    }));

    res.json({
      success: true,
      notifications: formattedNotifications,
      unreadCount: unreadCount
    });

    const currentUser = await target_users.findOne({ where: { user_Id: userId }, attributes: ['username'] });
    if (currentUser) io.to(currentUser.username).emit('unread_count_update', { unreadCount });

  } catch (error) {
    console.error('❌ Error fetching notifications:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});







//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//======================================= Create notifications route    ============================== //

router.put('/notifications/read/:notificationId', protect, async (req, res) => {
  try {
    const { notificationId } = req.params;
    const userId = req.user.user_Id;

    const notification = await Notifications.findOne({
      where: { notification_Id: notificationId, receiver_Id: userId }
    });

    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    notification.isRead = true;
    await notification.save();

    res.json({ success: true, message: 'Marked as read' });
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//======================================= Mark as Read notifications  ================================ //

router.put('/notifications/read-all', protect, async (req, res) => {
  try {
    const userId = req.user.user_Id;

    await Notifications.update(
      { isRead: true },
      { where: { receiver_Id: userId, isRead: false } }
    );

    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});


router.post('/update-language', protect, async (req, res) => {
  try {
    const { lang } = req.body;
    const userId = req.user.user_Id; 

    const [preference, created] = await Preference.findOrCreate({
      where: { user_Id: userId },
      defaults: { language: lang }
    });

    if (!created) {
      await preference.update({ language: lang });
    }

    res.status(200).json({ success: true, message: 'Language updated successfully' });
  } catch (error) {
    console.error('Error updating language:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});


router.post('/update-theme', protect, async (req, res) => {
  try {
    const { theme } = req.body;
    const userId = req.user.user_Id;

    const [preference] = await Preference.findOrCreate({
      where: { user_Id: userId }
    });

    await preference.update({ theme: theme });
    res.status(200).json({ success: true, message: 'Theme updated successfully' });
  } catch (error) {
    console.error('Error updating theme:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;