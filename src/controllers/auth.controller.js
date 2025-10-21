const User = require("../models/User");
const Role = require("../models/Role");
const bycrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createAccessToken, createRefreshToken, verifyRefreshToken } = require("../utils/token");

const registerUser = async (req, res) => {
    const { name, email, password, role, age } = req.body;
    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists with same email!' });
        }
        // Hash password
        const hashedPassword = await bycrypt.hash(password, 10);
        // Create new user
        const newUser = new User({ name, email, password: hashedPassword, role, age });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Find user by email

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // Compare password
        const isMatch = await bycrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        // Create and assign a token
        const accessToken = createAccessToken({ id: user._id });
        const refreshToken = createRefreshToken({ id: user._id });

        // store refresh token in DB
        user.refreshToken.push(refreshToken);
        await user.save();

        // Set refresh token in HTTP-only cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Strict', // CSRF protection use 'None' if frontend is different domain
            maxAge: process.env.JWT_REFRESH_EXPIRES_IN // 2 hours
        });


        res.json({ accessToken, user: { id: user._id, name: user.name, email: user.email } });
    }
    catch (error) {
        console.error(error, "error while login");
        res.status(500).json({ message: 'Server error' });
    }
};

const refreshToken = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        if (!token) {
            return res.status(401).json({ message: "No refresh token provided" });
        }
        // Verify token
        const decoded = verifyRefreshToken(token);
        const user = await User.findById(decoded.id);
        if (!user || !user.refreshToken.includes(token)) {
            return res.status(401).json({ message: "Invalid refresh token" });
        }

        // create new tokens
        const newAccessToken = createAccessToken({ id: user._id });
        const newRefreshToken = createRefreshToken({ id: user._id });

        // replace old refresh token
        user.refreshTokens = user.refreshTokens.filter((t) => t !== token);
        user.refreshTokens.push(newRefreshToken);
        await user.save();

        // Set new refresh token in HTTP-only cookie
        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'none', // CSRF protection use 'None' if frontend is different domain
            maxAge: process.env.JWT_REFRESH_EXPIRES_IN // 2 hours
        });

        res.json({ accessToken: newAccessToken });
    } catch (error) {
        console.error(error, "Error in refresh token");
        res.status(403).json({ message: "Invalid or expired token" });

    }
};

const logoutUser = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        if (!token) {
            return res.status(400).json({ message: "No token provided" });
        }
        const decoded = verifyRefreshToken(token);
        const user = await User.findById(decoded.id);
        if (user) {
            user.refreshTokens = user.refreshTokens.filter((t) => t !== token);
            await user.save();
        }
        res.clearCookie('refreshToken', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'Strict' });
        res.json({ message: "Logged out successfully" });
    } catch (error) {
        console.error(error, "Error in logout");
        res.status(500).json({ message: "Server error" });
    }
}

const createRole = async (req, res) => {
    try {
        const { name } = req.body;
        const existingRole = await Role.findOne({ name });
        if (existingRole) {
            return res.status(400).json({ message: 'Role already exists' });
        }
        const newRole = new Role({ name });
        await newRole.save();
        res.status(201).json({ message: 'Role created successfully', role: newRole });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error });
    }
}

module.exports = { registerUser, loginUser, refreshToken, logoutUser, createRole };