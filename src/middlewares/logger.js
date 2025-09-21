const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url} ${req.originalUrl} - ${new Date().toISOString()}`);
    next();
}

module.exports = logger;