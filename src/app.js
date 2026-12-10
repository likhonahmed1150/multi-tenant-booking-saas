const express = require('express') 
const errormiddleware = require('./Middlewares/error.middleware')

const app = express();


app.use(express.json()); 



app.use(errormiddleware)

module.exports = app ; 