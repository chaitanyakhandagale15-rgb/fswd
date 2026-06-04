function auth(req, res, next) {
    const isLoggedIn = true; // simulate authentication

    if (isLoggedIn) {
        next();
        console.log('User is authenticated');
    } else {
        res.status(401).send("Unauthorized Access");
    }
}

module.exports = auth;