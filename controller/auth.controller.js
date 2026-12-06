const users = require('../models/user.model');
const bcrypt = require('bcrypt');
const uuid = require('uuid');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {

    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const existingUser = await users.findOne({ email });
        if(existingUser){
            return res.status(400).json({ message: 'user already exists' });
        }

        const newUser = new users({
            id : uuid.v4(),
            email,
            password: hashedPassword,
        });

        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });

    }catch (error) {
        console.error('error registering user:', error.message);
        res.status(500).json({ message: 'server error' });
    }

}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await users.findOne({ email });
        console.log(user)
        if(!user){
            return res.status(404).json({ message: 'invalid credentials' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(401).json({ message: 'invalid credentials' });
        }

        const payload = {
            id : user.id,
            email : user.email,
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        req.user = payload;

        res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'strict' });
        return res.status(200).json({ message: 'login successful' });

    }catch (error) {
        console.error('error logging in user:', error.message);
        res.status(500).json({ message: 'server error' });
    }
}


module.exports = {
    registerUser,
    loginUser,
}