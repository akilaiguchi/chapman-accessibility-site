const path = require('path');
const mysql = require('mysql2');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting:', err.message);
    } else {
        console.log('MySQL connected.');
    }
});

module.exports = connection;