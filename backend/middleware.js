const jwt = require('jsonwebtoken');
const userMiddleware = async (req, res, next) => {


    // Safely extract token from cookie or Authorization header
    let token = null;
    if (req.cookies && req.cookies.token) token = req.cookies.token;
    else if (req.headers && req.headers.authorization && typeof req.headers.authorization === 'string') {
        const parts = req.headers.authorization.split(' ');
        if (parts.length === 2) token = parts[1];
    }


    try {
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = await jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded) {
            return res.status(403).json({ message: 'Invalid token' });
        }

        req.userId = decoded.userId;
        return next();
    } catch (error) {
        // Log the actual error for debugging (don't leak sensitive details in production)
        console.error('token verification error:', error);
        return res.status(401).json({ message: 'User not logged in' });
    }
}

module.exports = { userMiddleware };