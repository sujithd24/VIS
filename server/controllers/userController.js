const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');
const validateEmail = require('../validators/emailValidator');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Example controller functions for user management
const userController = {
    registerUser: async (req, res) => {
    try {
        const { username, email, password, address, firstName, lastName, phoneNumber , role } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        if (validateEmail(email).ok === false) {
            return res.status(400).json({ message: 'Invalid email address' });
        }
        if( userModel.findOne({ email }) ) {
            return res.status(400).json({ message: 'Email already in use' });
        }
        const newUser = new userModel({
            username,
            email,
            password: hashedPassword,
            address,
            firstName,
            lastName,
            phoneNumber,
            role,
        });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error });
    }
    },
    login : async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await userModel.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }
             const token = jwt.sign(
      { id: user._id, email: user.email , role: user.role }, 
      JWT_SECRET, 
      { expiresIn: '1h' }
    );

            res.status(200).json({ message: 'Login successful', token });
        } catch (error) {
            res.status(500).json({ message: 'Error logging in', error });
        }  
    },
    getAllUsers: async (req, res) => {
        try {
            const users = await userModel.find();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching users', error });
        }   
    },
    updateUser: async (req, res) => {
        try {
            const { id } = req.params;
            const updates = req.body;
            if (updates.password) {
                const salt = await bcrypt.genSalt(10);
                updates.password = await bcrypt.hash(updates.password, salt);
            }
            const updatedUser = await userModel.findByIdAndUpdate(id, updates, { new: true });
            if (!updatedUser) {
                return res.status(404).json({ message: 'User not found' });
            }   
            res.status(200).json(updatedUser);
        } catch (error) {
            res.status(500).json({ message: 'Error updating user', error });
        }   
    },
    deleteUser: async (req, res) => {
        try {
            const { id } = req.params;
            const deletedUser = await userModel.findByIdAndDelete(id);
            if (!deletedUser) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json({ message: 'User deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting user', error });
        }
    },
    getUserById: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await userModel.findById(id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }   
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching user', error });
        }
    },
};

module.exports = userController;
        