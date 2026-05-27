const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized: User not authenticated'
        });
      }
  
      const userRole = req.user.role;
  
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: `Forbidden: ${userRole} role is not allowed to access this resource`,
          allowedRoles: allowedRoles
        });
      }
  
      next();
    };
  };
  
  module.exports = roleMiddleware;