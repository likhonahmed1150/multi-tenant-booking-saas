const express = require('express')
const validate = require('../middlewares/validate.middleware')
const { registerSchema, loginSchema } = require('../validators/user.validator')
const { registerUser, loginUser } = require('../controllers/auth/auth.controller')

const router = express.Router();


router.post('/register', validate(registerSchema), registerUser)
router.post('/login', validate(loginSchema), loginUser) // token validate kora laglo na ?


module.exports = router;
