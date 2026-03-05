const db = require('../config/db');

const insertMarkerReaction = (UserID, MarkerID, Type) => {
    return new Promise((resolve, reject) => {
        const query = 'INSERT INTO reaction(UserID, MarkerID, Type) VALUES (?, ?, ?)';

        db.query(query, [UserID, MarkerID, Type], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

const removeReaction = (ReactionID) => {
    return new Promise((resolve, reject) => {
        const query = 'DELETE FROM reaction WHERE ReactionID = ?';

        db.query(query, [ReactionID], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

const insertCommentReaction = (UserID, CommentID, Type, MarkerID) => {
    return new Promise((resolve, reject) => {
        const query = 'INSERT INTO reaction(UserID, CommentID, Type, MarkerID) VALUES (?, ?, ?, ?)';

        db.query(query, [UserID, CommentID, Type, MarkerID], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}
const getExistingMarkerVote = (UserID, MarkerID) => {
    return new Promise((resolve, reject) => {
        const query = 'SELECT * FROM reaction WHERE UserID = ? AND MarkerID = ? AND CommentID IS NULL';
        db.query(query, [UserID, MarkerID], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result[0] || null);
            }
        });
    });
}


module.exports = {
    insertMarkerReaction,
    insertCommentReaction,
    removeReaction,
    getExistingMarkerVote,
};