
const errorHandler = (err, req, res, next) => {
    console.error("Server Error:", err);

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        msg: err.message || "Internal server error"
    });
};

module.exports = errorHandler;
