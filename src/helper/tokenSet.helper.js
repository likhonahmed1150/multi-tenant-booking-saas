const jwt = require('jsonwebtoken')
const { jwtKey } = require('../config/env')


function tokenset(user) {

    const tokenuser = {
        userid: user.id,
        role: user.role
    };
    const token = jwt.sign(tokenuser, jwtKey, { expiresIn: '1d' });


    return token;
}

module.exports = {tokenset}; 