const db = require('../config/db');

const getActiveMarkers = () => {
    return new Promise((resolve, reject) => {
        const query = 'SELECT * FROM marker WHERE Status = 1';

        db.query(query, (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

const getMarkerReactions = (MarkerID) => {
    return new Promise((resolve, reject) => {

        const query = `
        SELECT 
            SUM(Type = 'Upvote') AS upvotes,
            SUM(Type = 'Downvote') AS downvotes
        FROM reaction 
        WHERE MarkerID = ? AND CommentID IS NULL
        `;

        db.query(query, [MarkerID], (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};


const getUserVoteOnMarker = (markerId, userId) => {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT *
            FROM reaction
            WHERE MarkerID = ? AND UserID = ? AND CommentID IS NULL
        `;

        db.query(query, [markerId, userId], (err, results) => {
            if (err) {
                reject(err);
            } else {
                if (results.length == 0) {
                    resolve(null);
                } else {
                    resolve(results[0]);
                }
            }
        });
    });
}

// const getCommentReactions = (CommentID) => {
//     return new Promise((resolve, reject) => {

//         const query = `
//         SELECT 
//             SUM(Type = 'Upvote') AS upvotes,
//             SUM(Type = 'Downvote') AS downvotes
//         FROM reaction 
//         WHERE CommentID = ?
//         `;

//         db.query(query, [CommentID], (err, results) => {
//             if (err) {
//                 reject(err);
//             } else {
//                 resolve(results);
//             }
//         });
//     });
// }

module.exports = {
    getActiveMarkers,
    getMarkerReactions,
    getUserVoteOnMarker,
};
