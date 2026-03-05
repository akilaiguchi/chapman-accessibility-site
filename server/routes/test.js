// routes/test.js
const express = require('express');
const router = express.Router();
const db = require('../config/db'); 

router.get('/test-db-connection', (req, res) => {
    db.query('SELECT 1', (err) => {
        if (err) {
            res.status(500).send('Database connection failed: ' + err.message);
        } else {
            res.send('Connected to the database!');
        }
    });
});

module.exports = router;
