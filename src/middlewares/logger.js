const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url} ${req.originalUrl} - ${new Date().toISOString()}`);
    console.log('headers', req.headers['content-type'])
    next();
}

module.exports = logger;