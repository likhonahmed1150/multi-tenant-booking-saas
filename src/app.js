const express = require('express')
const errormiddleware = require('./middlewares/error.middleware');
const AppError = require('./utils/appError')
const authRoutes = require('./routes/auth.routes');
const restaurantRoutes = require('./routes/restaurant.routes')
const cookieParser = require('cookie-parser');

const app = express();


app.use(express.json());
app.use(cookieParser())

app.use('/api/auth',authRoutes)
app.use('/api/restaurant',restaurantRoutes)


app.get('/api/check', (req, res) => {
    res.status(200).json({
        success: true,
        status: 200,
        message: 'server is healthy'
    })
})

app.all('/{*splat}', (req, res, next) => {
    next(new AppError(404, `Route ${req.originalUrl} not found`));
});

app.use(errormiddleware)

module.exports = app; 