function errorHandler(err, req, res, next) {
    console.error("❌ Error:", err);

    const status = err.status || (err.message.includes("obligatorio") ? 400 : 500);

    res.status(status).json({
        error: status === 500 ? "Internal Server Error" : "Bad Request",
        message: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined
    });
}

module.exports = errorHandler;
