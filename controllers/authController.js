// controllers/authController.js
const mongoose = require('mongoose');
const User = require('../models/User');

// Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;


        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }

        const user = await User.create({ name, email, password });

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Users
const getUsers = async (req, res) => {

    try {
        const users = await User.find().select('-password');
        res.json({
            success: true,
            count: users.length,
            users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id).select('-password');
        if (!user) {
            const totalUsers = await User.countDocuments();
            const sampleUser = await User.findOne();

            return res.status(404).json({
                success: false,
                message: "User not found",
                requestedId: id,
                totalUsersInDatabase: totalUsers,
                sampleUserId: sampleUser ? sampleUser._id : null,
                note: "Make sure the ID exists in the response of GET /api/users"
            });
        }

        console.log("User Found:", user.name);
        console.log("=== DEBUG END ===");

        res.json({ success: true, user });

    } catch (error) {
        console.error("Error in getUserById:", error);
        next(error);
    }
};

// ==================== UPDATE USER ====================
const updateUser = async (req, res,) => {
    try {
        const { name, email } = req.body;
        const userId = req.params.id;

        // Check if user exists
        let user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Update fields
        if (name) user.name = name;
        if (email) user.email = email;

        const updatedUser = await user.save();

        res.json({
            success: true,
            message: 'User updated successfully',
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email
            }
        });
    } catch (error) {
        console.log("error while updating the user:", error);
    }
};

module.exports = {
    registerUser,
    getUsers,
    getUserById,
    updateUser
};
