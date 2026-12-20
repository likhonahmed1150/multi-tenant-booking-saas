const { pool, query } = require('../../db/index');
const AppError = require('../../utils/appError');

async function createrestaurant(req, res) {
    const ownerId = req.user.id;

  
    const { name, address, phone = null } = req.body;

    const result = await pool.query(
        `INSERT INTO restaurants (owner_id, name, address, phone)
     VALUES ($1, $2, $3, $4)
     RETURNING id, owner_id, name, address, phone, created_at, updated_at`,
        [ownerId, name, address, phone]
    );

    return res.status(201).json({
        success: true,
        data: result.rows[0],
    });
}

async function getAllrestaurant(req, res) {
    const { rows } = await query(
        `SELECT id, owner_id, name, address, phone, created_at, updated_at
     FROM restaurants
     WHERE owner_id = $1
     ORDER BY id DESC`,
        [req.user.id]
    );

    return res.status(200).json({
        data: rows,
    });
}

async function getrestaurantById(req, res) {
    const { id } = req.params;

    const { rows } = await query(
        `SELECT id, owner_id, name, address, phone, created_at, updated_at
     FROM restaurants
     WHERE id = $1 AND owner_id = $2`,
        [id, req.user.id]
    );

    if (rows.length === 0) {
        throw new AppError(404, 'Restaurant not found');
    }

    return res.status(200).json({
        data: rows[0],
    });
}



// UPADATE //////!!!!!!!!!!!!!!!!/

async function updaterestaurant(req, res) {
    const { id } = req.params;

    const allowedFields = ['name', 'address', 'phone']
    const objectfields = Object.entries(req.body)

    const updatevalue = objectfields.filter(([key, value]) => allowedFields.includes(key) && value !== undefined)

    if (updatevalue.length === 0) {
        throw new AppError(400, 'At least one field is required to update')
    }

    const fields = updatevalue.map(([key], i) => `${key}=$${i + 3}`);

    const newValue = updatevalue.map(([, value]) => value)

    const values = [id, req.user.id].concat(newValue)


    const { rows } = await query(`
        UPDATE restaurants 
        SET ${fields.join(', ')},updated_at = now()
         WHERE id = $1 AND owner_id = $2 
        RETURNING id,owner_id,name,address,phone,created_at,updated_at
        `, values) 

    if (rows.length === 0) {
        throw new AppError(404, 'Restaurant not found')
    }

    return res.status(200).json({
        data: rows[0]
    })
}

async function deleterestaurantById(req, res) {
    const { id } = req.params;

    const { rows } = await query(
        `DELETE FROM restaurants
     WHERE id = $1 AND owner_id = $2
     RETURNING id`,
        [id, req.user.id]
    );

    if (rows.length === 0) {
        throw new AppError(404, 'Restaurant not found');
    }

    return res.status(200).json({
        data: rows[0],
    });
}



module.exports = {
    createrestaurant,
    getAllrestaurant,
    getrestaurantById,
    updaterestaurant,
    deleterestaurantById,
};