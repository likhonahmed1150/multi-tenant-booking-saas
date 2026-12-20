const jwt = require('jsonwebtoken');
const AppError = require('../utils/appError');


async function validateToken(req, res, next) {
  const token = req.cookies?.usertoken;
  if (!token) {
    throw new AppError(401, 'Unauthorized token unavailable')
  }

  try {
    const decoded = await jwt.verify(token, process.env.JWT_KEY)
  
    req.user = decoded;

    return next()

  } catch (err) {
    throw new AppError(401, 'Unauthorized: invalid or expired token')
  }
}

module.exports = {validateToken};

