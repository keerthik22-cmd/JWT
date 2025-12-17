const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const users = require('../models/user');


// Generate tokens
const generateAccessToken = (user) => {
return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
};


const generateRefreshToken = (user) => {
return jwt.sign(user, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
};


// Register
exports.register = async (req, res) => {
const { username, password } = req.body;
const hashedPassword = await bcrypt.hash(password, 10);
users.push({ username, password: hashedPassword });
res.json({ message: 'User registered successfully' });
};


// Login
exports.login = async (req, res) => {
const { username, password } = req.body;
const user = users.find(u => u.username === username);


if (!user) return res.status(401).json({ message: 'User not found' });


const valid = await bcrypt.compare(password, user.password);
if (!valid) return res.status(403).json({ message: 'Invalid password' });


const payload = { username: user.username };
const accessToken = generateAccessToken(payload);
const refreshToken = generateRefreshToken(payload);


res.cookie('refreshToken', refreshToken, { httpOnly: true });
res.json({ accessToken });
};


// Refresh Token
exports.refresh = (req, res) => {
const refreshToken = req.cookies.refreshToken;
if (!refreshToken) return res.sendStatus(401);


jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
if (err) return res.sendStatus(403);
const accessToken = generateAccessToken({ username: user.username });
res.json({ accessToken });
});
};


// Logout
exports.logout = (req, res) => {
res.clearCookie('refreshToken');
res.json({ message: 'Logged out successfully' });
};