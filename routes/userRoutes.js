const express = require('express');
const router = express.Router();

const {registerUser} = require('../controllers/userController');

// router.get("/user", registerUser);
router.post('/register', registerUser);

module.exports = router;