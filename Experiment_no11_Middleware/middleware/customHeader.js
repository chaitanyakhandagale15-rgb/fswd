function customHeader(req, res, next) {
    res.setHeader('X-Custom-Header', 'Hello World!');
    console.log('Custom header added to response');
    next();
}

module.exports = customHeader;