function logger(req, res, next) {
    console.log(`Request Method: ${req.method}, URL: ${req.url}`);
    console.log('Request Headers:', req.headers);
    next(); 
}

module.exports = logger;