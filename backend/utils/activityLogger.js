const ActivityLog = require('../models/ActivityLog');

const logActivity = async (userId, action, bookId = null, details = null, req = null) => {
  try {
    const log = new ActivityLog({
      user: userId,
      action,
      book: bookId,
      details,
      ipAddress: req?.ip || null,
      userAgent: req?.get('user-agent') || null,
    });
    await log.save();
  } catch (error) {
    console.error('Activity log error:', error);
  }
};

module.exports = logActivity;
