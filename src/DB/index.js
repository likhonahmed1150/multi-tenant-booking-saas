const { Pool } = require('pg')


const connectionString = process.env.NODE_ENV === 'test'
    ? process.env.TEST_DATABASE_URL
    : process.env.DATABASE_URL;

const pool = new Pool({ connectionString })  // কানেকশন পুল রেডি করলাম //  


const testConnection = async () => {

    const result = await pool.query('SELECT NOW()');  // টেস্ট করার জন্ন একটা নরমাল টাইম কোয়েরি (FIND) পাঠানো হলো / await + pg package এর কারনে আউটপুট রেজাল্ট এ সেভ হয় । 

    console.log('PostgreSQL Connected:', result.rows[0].now);

};

module.exports = {
    query: (text, params) => pool.query(text, params), // এটা শর্ট হেল্পার ফাংশন যা বার বার pool.query লেখা  ঠেকায়  । 


    pool, // পুল লাগে , টেস্ট এর পর pool.end() করে টেস্ট কানেকশন বন্ধ করার জন্ন ।   

    testConnection,
};



