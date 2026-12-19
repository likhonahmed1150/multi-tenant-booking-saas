const dotenv = require('dotenv');
dotenv.config({ quiet: true });


const isTest = process.env.NODE_ENV === 'test';
const connectionString = isTest ? process.env.TEST_DATABASE_URL : process.env.DATABASE_URL;


if (!connectionString) {
    throw new Error('Database URL is missing! Check your .env file.')
}
if (!process.env.JWT_KEY) {
    throw new Error('JWT_KEY is missing!')
}


module.exports = {
    connectionString,
    jwtKey: process.env.JWT_KEY
}