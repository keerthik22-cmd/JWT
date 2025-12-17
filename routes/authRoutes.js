const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/authController');


router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/refresh', controller.refresh);
router.post('/logout', controller.logout);


router.get('/protected', auth, (req, res) => {
res.json({ message: `Hello ${req.user.username}, protected data accessed` });
});


module.exports = router;