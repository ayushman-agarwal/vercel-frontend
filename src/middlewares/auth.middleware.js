const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');
const blacklistModel = require('../models/blacklist.model');

async function authMiddleware(req, res, next) {
    const token = req.cookies.token;
    if(!token) {
        return res.status(401).json({ message: 'No token found, authorization denied' });
    }

    const ifBlacklisted = await blacklistModel.findOne({ token });
    if(ifBlacklisted) {
        return res.status(401).json({ message: 'Token is invalid' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Fetch the full user details from database using the ID from token
        const user = await userModel.findById(decoded.id).select('-password'); // Exclude password from response
        if(!user) {
            return res.status(401).json({ message: 'User not found, authorization denied' });
        }
        req.user = user; // Attach full user object to request
        next();
    } catch (err) {
        res.status(401).json({ message: 'Invalid token, authorization denied' });
    }
}
module.exports = { authUser: authMiddleware }; 