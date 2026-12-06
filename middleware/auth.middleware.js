const jwt = require('jsonwebtoken');
const Users = require('../models/user.model');

const authMiddleware = async (req, res, next) => {
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await Users.findOne({ id: decoded.id });   
        if(!user){
            return res.status(401).json({ message: 'User not found' });
        }

        req.user = user;
        next();
    }catch(error){
        console.error(error);
        res.status(401).json({ message: 'Unauthorized' });
    }
}

module.exports = authMiddleware;