const passport = require("passport");

function requireAuth(req, res, next) {
  passport.authenticate("jwt", { session: false }, (error, user) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }
    console.log("Authenticated user:", user);
    console.log("Request user before assignment:", req.user);    
    req.user = user;
    console.log("Request user after assignment:", req.user);
    next();
  })(req, res, next);
}

module.exports = requireAuth;