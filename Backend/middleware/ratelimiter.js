
const rateLimit = require("express-rate-limit");

const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many AI requests. Please try again later."
    }
});

module.exports = aiLimiter;
