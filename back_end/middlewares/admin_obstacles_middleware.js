const UserRestriction = require('../../DB/models/AdminObstacles'); 
const Block = require('../../DB/models/blocks');

const { Op } = require('sequelize');


const checkRestriction = (field) => {
  return async (req, res, next) => {
    try {
      const fieldMap = {
        'like': 'can_like',
        'create_post': 'can_create_posts',
        'comment': 'can_comment',
        'send_message': 'can_send_messages',
        'shadow_ban': 'shadow_banned'
      };

      const dbField = fieldMap[field] || `can_${field}`;

      const userId = req.user?.user_Id;
      if (!userId) {
        return res.status(422).json({ success: false, msg: 'مستخدم غير مصرح له' });
      }

      const restriction = await UserRestriction.findOne({
        where: { user_Id: userId, is_active: true },
        attributes: ['restriction_id', dbField, 'reason', 'expires_at']
      });

      if (!restriction) return next();
      console.log(restriction);
      if (restriction.expires_at && new Date(restriction.expires_at) <= new Date()) {
        UserRestriction.update({ is_active: false }, { where: { restriction_id: restriction.restriction_id } });
        return next();
      }

      
      if (restriction[dbField] === false) {
        return res.status(406).json({
          success: false,
          restricted: true,
          msg: `عذراً، لقد تم تقييدك من قِبل الإدارة. السبب: ${restriction.reason || 'مخالفة معايير المنصة'}`
        });
      }

      next();
    } catch (error) {
      console.error(`❌ خطأ في فحص القيد [${field}]:`, error);
      return res.status(500).json({ success: false, msg: 'حدث خطأ داخلي في الخادم' });
    }
  };
};


module.exports = checkRestriction;