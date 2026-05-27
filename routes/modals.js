const express = require('express');
const router = express.Router();

const protect = require('../back_end/middlewares/authMiddleware');
const Role = require('../back_end/middlewares/roleMiddleware');

const Post = require('../DB/models/posts');
const Comment = require('../DB/models/comments');

const Likes = require('../DB/models/likes');
const User = require('../DB/models/Users');
const UserBio = require('../DB/models/user_Bio');

const UserNotifications = require('../DB/models/user_Notifications');
const Notifications = require('../DB/models/notifications');

const UserSecurity = require('../DB/models/user_Privacy');

const follow_request = require('../DB/models/follow_request');
// const target_user_profile = require('../DB/models/target_user_profile');

const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const target_users = require('../DB/models/target_user_profile');


// جلب إعدادات الإشعارات للمستخدم الحالي
router.get('/get-notification-settings', protect, async (req, res) => {
  try {
    const userId = req.user.user_Id;
    
    const settings = await UserNotifications.findOne({
      where: { user_Id: userId }
    });
    
    if (!settings) {
      // إعدادات افتراضية إذا لم تكن موجودة
      return res.json({
        success: true,
        settings: {
          notify_messages: true,
          notify_likes: true,
          notify_followers: false,
          notify_comments: true,
          notify_visits: false,
          notify_blocked: false,
          quiet_mode: false
        }
      });
    }
    
    res.json({
      success: true,
      settings: {
        notify_messages: settings.notify_messages,
        notify_likes: settings.notify_likes,
        notify_followers: settings.notify_followers,
        notify_comments: settings.notify_comments,
        notify_visits: settings.notify_visits,
        notify_blocked: settings.notify_blocked,
        quiet_mode: settings.quiet_mode
      }
    });
  } catch (error) {
    console.error('Error fetching notification settings:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// جلب إعدادات الأمان للمستخدم الحالي
router.get('/get-security-settings', protect, async (req, res) => {
  try {
    const userId = req.user.user_Id;
    
    const settings = await UserSecurity.findOne({
      where: { user_Id: userId }
    });
    
    if (!settings) {
      return res.json({
        success: true,
        settings: {
          private_account: false,
          two_factor_auth: true,
          login_alerts: true
        }
      });
    }
    
    res.json({
      success: true,
      settings: {
        private_account: settings.private_account,
        two_factor_auth: settings.two_factor_auth,
        login_alerts: settings.login_alerts
      }
    });
  } catch (error) {
    console.error('Error fetching security settings:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// جلب البيانات المهنية للمستخدم
router.get('/get-bio-settings', protect, async (req, res) => {
  try {
    const userId = req.user.user_Id;
    
    const bio = await UserBio.findOne({
      where: { user_Id: userId }
    });
    
    if (!bio) {
      return res.json({
        success: true,
        bio: {
          title: '',
          interests: '',
          hobbies: '',
          location: '',
          website: ''
        }
      });
    }
    
    res.json({
      success: true,
      bio: {
        title: bio.title || '',
        interests: bio.interests || '',
        hobbies: bio.hobbies || '',
        location: bio.location || '',
        website: bio.website || ''
      }
    });
  } catch (error) {
    console.error('Error fetching bio settings:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ---------------------------- Profile Bio Route ------------------------------------- //
// ---------------------------- Profile Bio Route ------------------------------------- //
router.put('/update-bio', protect, async (req, res) => {
  try {
    const userId = req.user.user_Id;
    const { title, interests, hobbies, location, website } = req.body;
    
    await UserBio.upsert({
      user_Id: userId,
      title: title || null,
      interests: interests || null,
      hobbies: hobbies || null,
      location: location || null,
      website: website || null
    });
    
    res.status(200).json({ 
      success: true, 
      message: '✅ تم تحديث بياناتك المهنية بنجاح' 
    });
  } catch (error) {
    console.error("Bio Update Error:", error);
    res.status(500).json({ 
      success: false, 
      message: '❌ فشل تحديث البيانات المهنية' 
    });
  }
});

// ---------------------------------- update-security ---------------------------------------- //
router.put('/update-security', protect, async (req, res) => {
  try {
    await UserSecurity.upsert({
      user_Id: req.user.user_Id,
      private_account: req.body.private_account,
      two_factor_auth: req.body.two_factor_auth,
      login_alerts: req.body.login_alerts
    });

    res.status(200).json({ success: true, message: 'تم تحديث إعدادات الأمان بنجاح' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'حدث خطأ أثناء تحديث الأمان' });
  }
});


// ======================================== Settings Change Varify ================================= //
router.post('/verify_GetMyData',protect, async (req, res) => {
  try {
    // افترضنا أنك تستخدم Middleware لجلب معرف المستخدم الحالي (req.user.user_Id)
    const userId = req.user?.user_Id || req.body.user_Id; 
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ success: false, message: 'كلمة المرور مطلوبة!' });
    }

    // جلب المستخدم من قاعدة البيانات
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(408).json({ success: false, message: 'المستخدم غير موجود!' });
    }

    // التحقق من صحة كلمة المرور
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'كلمة المرور غير صحيحة!' });
    }

    // إرسال البيانات الحقيقية بعد استبعاد الباسورد للأمان
    const { password: _, ...secureUserData } = user.toJSON();
    return res.json({ success: true, user: secureUserData });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'حدث خطأ في الخادم!' });
  }
});


////////////////////////////////////////////////////////
router.post('/update-password',protect, async (req, res) => {
  try {
    const { userId, oldPassword, newPassword } = req.body;

    if (!userId || !oldPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'جميع الحقول مطلوبة!' });
    }

    // 1. جلب المستخدم الحالي من قاعدة البيانات
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'المستخدم غير موجود!' });
    }

    // 2. التحقق من صحة كلمة المرور القديمة الحالية
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'كلمة المرور القديمة غير صحيحة!' });
    }

    // 3. تشفير كلمة المرور الجديدة (هاشينج بـ 10 سولتس)
    const salt = await bcrypt.genSalt(10);
    const hashedNewPassword = await bcrypt.hash(newPassword, salt);

    // 4. حفظ كلمة المرور الجديدة المشفرة في قاعدة البيانات
    user.password = hashedNewPassword;
    await user.save();

    return res.json({ success: true, message: 'تم تحديث كلمة المرور بنجاح!' });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'حدث خطأ داخلي في الخادم!' });
  }
});

module.exports = router;