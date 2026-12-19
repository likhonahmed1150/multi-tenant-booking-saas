const AppError = require('../utils/appError')

const AllowedRole = ['owner', 'customer', 'staff']

function authRole(role = []) {

    if (!Array.isArray(role) || role.length === 0) {
        throw new Error('Role cant be empty')
    }


    const invalidRole = role.filter((e) => !AllowedRole.includes(e))
    
    if (invalidRole.length > 0) {
        throw new Error('You dont have the access')
    }

    return  (req, res, next) => {
        if (!req.user) {
            throw new AppError(401, 'Unauthorized: user not authenticated')
        }

        if (!role.includes(req.user.role)) {
            throw new AppError(403, 'You dont have the access')
        }
        return next()
    }
}

module.exports = {authRole};
