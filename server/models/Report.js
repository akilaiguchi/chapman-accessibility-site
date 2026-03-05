const db = require('../config/db');



const insertReport = (UserID, Latitude, Longitude, TypeID, SiteID, Description) => {
    return new Promise((resolve, reject) => {
        const query = 'INSERT INTO marker (UserID, Latitude, Longitude, TypeID, SiteID, Description, Status) VALUES (?, ?, ?,?, ?, ?, 0)';

        db.query(query, [UserID, Latitude, Longitude, TypeID, SiteID,Description], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

module.exports = {
    insertReport,
};