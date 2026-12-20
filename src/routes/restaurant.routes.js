const { createrestaurantSchema, updaterestaurantSchema, paramIDschema } = require('../validators/restaurant.validator')
const { createrestaurant, getAllrestaurant, getrestaurantById, updaterestaurant, deleterestaurantById, } = require('../controllers/restaurant/restaurants.controller');

const {authRole} = require('../middlewares/role.middleware')
const express = require('express');
const router = express.Router();

const {validateToken} = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');


router.use(validateToken);
router.use(authRole(['owner']));

router.post('/create', validate( createrestaurantSchema ), createrestaurant);
router.get('/getAll', getAllrestaurant);
router.get('/get/:id', validate(paramIDschema ), getrestaurantById);
router.patch('/update/:id', validate({ params: paramIDschema, body: updaterestaurantSchema }), updaterestaurant);
router.delete('/delete/:id', validate({ params: paramIDschema }), deleterestaurantById);


module.exports = router;