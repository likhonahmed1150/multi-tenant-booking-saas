const bcrypt = require('bcrypt');
const { cookieSet } = require('../../helper/cookie.helper')
const {tokenset} = require('../../helper/tokenSet.helper')
const { pool } = require('../../db/index')


async function registerUser(req, res) {

    // DATA FROM CLIENT ///
    const { email, username, password, role } = req.body;

    
    // PASS  --- HASHED /// 
    const hashedpass = await bcrypt.hash(password, 10);


    // DB INSERT QUERY /// 
    const insertQuery = `
        INSERT INTO users (email,username,password_hash,role)
        VALUES($1, $2 , $3, $4)
        RETURNING id, email, username, role , created_at
    `;
    const result = await pool.query(
        insertQuery, [email, username, hashedpass, role]
    )
    const user = result.rows[0];



    //  TOKEN  ///
    const token = tokenset(user);
    cookieSet(token, res)

    // RESPONSE ///
    res.status(201).json({
        success: true,
        data: { user }
    })
}


async function loginUser(req, res) {

    // DATA FROM CLIENT ///
    const { email, password } = req.body;

    // DB FETCHING QUERY /// 
    const selectQuery = `
        SELECT id, email, username, password_hash, role, created_at
        FROM users
        WHERE email = $1
    `;
    const result = await pool.query(selectQuery, [email]);
    const user = result.rows[0];

    // USER & PASSWORD -- VALIDATION ///
    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        });
    }


    // TOKEN ///
    const token = tokenset(user);
    cookieSet(token, res);


    // SAFE-USER SET IN USER // !!!
    const { password_hash, ...safeUser } = user;


    // RESPONSE /// 
    return res.status(200).json({
        success: true,
        data: { user: safeUser }
    });
}

module.exports = { registerUser, loginUser };