const rateLimit = require('express-rate-limit')
const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    messages: {
        success: false,
        message: "Too many request"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
})
module.exports = aiLimiter
