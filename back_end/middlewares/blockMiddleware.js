const Block = require('../../DB/models/blocks');
const target_user_profile = require('../../DB/models/target_user_profile');
const { Op } = require('sequelize');

const checkBlockStatus = async (req, res, next) => {
  try {
    if (!req || !req.user) {
      return res.status(401).json({ success: false, message: 'غير مصرح لك، يرجى تسجيل الدخول أولاً.' });
    }

    const myUser_Id = req.user.user_Id;

    let targetUserId = req.params?.targetUserId || req.body?.targetUserId;

    const targetUsername = req.params?.username || 
                           req.params?.partnerUsername || 
                           req.body?.username || 
                           req.body?.receiver_username;

    if (!targetUserId && targetUsername) {
      const user = await target_user_profile.findOne({ where: { username: targetUsername } });
      if (user) {
        targetUserId = user.user_Id || user.userId || user.id;
      }
    }

    if (!targetUserId) {
      return next();
    }

    if (myUser_Id === targetUserId) {
      return next();
    }

    

    const blockExists = await Block.findOne({
      where: {
        [Op.or]: [
          { blocker_Id: myUser_Id, blocked_Id: targetUserId },
          { blocker_Id: targetUserId, blocked_Id: myUser_Id }
        ]
      }
    });
    
    if (blockExists) {
      const isBlockedByMe = blockExists.blocker_Id === myUser_Id;
      
      const statusMessage = isBlockedByMe 
        ? "لقد قمت بحظر هذا المستخدم. لا يمكنك التفاعل معه."
        : "هذا المستخدم قام بحظرك. لا يمكنك التفاعل معه.";
      
      console.log("🛑 [BLOCK DETECTED] تم حجز الطلب وإرسال 403");
      return res.status(403).json({
        success: false,
        Block: true,
        error: "Forbidden",
        msg: statusMessage,
        blockedByMe: isBlockedByMe,
        blockedByTarget: !isBlockedByMe
      });
    }

    next();

  } catch (error) {
    console.error("خطأ في فحص الـ Middleware للحظر:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "حدث خطأ أثناء فحص الصلاحيات." });
  }
};

module.exports = checkBlockStatus;