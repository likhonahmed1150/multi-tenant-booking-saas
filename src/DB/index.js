const { Pool } = require('pg')

const {connectionString} = require('../config/env.js')


// কানেকশন পুল  ///
const pool = new Pool({ connectionString })


const testConnection = async () => {

    const result = await pool.query('SELECT NOW()');   // উপমা For TEST /// 

    console.log('PostgreSQL Connected:', result.rows[0].now);

};


module.exports = {


    // এটা শর্ট হেল্পার ফাংশন যা বার বার pool.query লেখা  ঠেকায়  । 
    query: (text, params) => pool.query(text, params),
    pool,
    testConnection,
};



