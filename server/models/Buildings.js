const db = require('../config/db');

const getBuildings = () => {
    return new Promise((resolve, reject) => {
        const query = 'SELECT DISTINCT Name FROM site';

        db.query(query, (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

module.exports = {
    getBuildings,
};
