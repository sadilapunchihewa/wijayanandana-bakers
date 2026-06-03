import { isAdminEmail } from "../config/admin.js";

const adminOnly = (req, res, next) => {
  const email = req.user?.email;

  if (!email || !isAdminEmail(email)) {
    return res.status(403).json({
      success: false,
      message: "Access Denied",
    });
  }

  return next();
};

export default adminOnly;
