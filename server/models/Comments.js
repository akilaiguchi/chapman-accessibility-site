const db = require('../config/db');

const getAllComments = () => {
    return new Promise((resolve, reject) => {
        const query = 'SELECT * FROM comment';
        db.query(query, (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

const getCommentById = (CommentID) => {
    return new Promise((resolve, reject) => {
        const query = 'SELECT * FROM comment WHERE CommentID = ?';
        db.query(query, [CommentID], (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results[0]);
            }
        });
    });
};

const getCommentsByMarker = (MarkerID) => {
    return new Promise((resolve, reject) => {
        const query = 'SELECT * FROM comment WHERE MarkerID = ? ORDER BY CreatedAt DESC';
        db.query(query, [MarkerID], (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

const getCommentsByUser = (UserID) => {
    return new Promise((resolve, reject) => {
        const query = 'SELECT * FROM comment WHERE UserID = ? ORDER BY CreatedAt DESC';
        db.query(query, [UserID], (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

const createComment = (commentData) => {
    return new Promise((resolve, reject) => {
        const { OriginalSubmission, MarkerID, UserID, Comment } = commentData;
        const query = 'INSERT INTO comment (OriginalSubmission, MarkerID, UserID, Comment) VALUES (?, ?, ?, ?)';
        
        db.query(query, [OriginalSubmission, MarkerID, UserID, Comment], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

module.exports = {
    getAllComments,
    getCommentById,
    getCommentsByMarker,
    getCommentsByUser,
    createComment
};
