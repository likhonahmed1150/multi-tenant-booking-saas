const express = require('express')
const errormiddleware = require('./Middlewares/error.middleware');
const AppError = require('./utils/appError')

const app = express();


app.use(express.json());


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