const Comments = require('../models/Comments');

const getAllComments = (req, res) => {
    Comments.getAllComments()
        .then(comments => res.status(200).json(comments))
        .catch(error => {
            console.error('Error fetching comments:', error);
            res.status(500).json({ error: 'Failed to fetch comments' });
        });
};

const getCommentById = (req, res) => {
    const { CommentID } = req.params;

    if (!CommentID) {
        return res.status(400).json({ error: 'CommentID is required' });
    }

    Comments.getCommentById(CommentID)
        .then(comment => {
            if (!comment) {
                return res.status(404).json({ error: 'Comment not found' });
            }
            res.status(200).json(comment);
        })
        .catch(error => {
            console.error('Error fetching comment:', error);
            res.status(500).json({ error: 'Failed to fetch comment' });
        });
};

const getCommentsByMarker = (req, res) => {
    const { MarkerID } = req.params;

    if (!MarkerID) {
        return res.status(400).json({ error: 'MarkerID is required' });
    }

    Comments.getCommentsByMarker(MarkerID)
        .then(comments => res.status(200).json(comments))
        .catch(error => {
            console.error('Error fetching marker comments:', error);
            res.status(500).json({ error: 'Failed to fetch marker comments' });
        });
};

const getCommentsByUser = (req, res) => {
    const { UserID } = req.params;

    if (!UserID) {
        return res.status(400).json({ error: 'UserID is required' });
    }

    Comments.getCommentsByUser(UserID)
        .then(comments => res.status(200).json(comments))
        .catch(error => {
            console.error('Error fetching user comments:', error);
            res.status(500).json({ error: 'Failed to fetch user comments' });
        });
};

const createComment = (req, res) => {
    console.log('Raw request body:', req.body);
    
    const { OriginalSubmission, MarkerID, UserID, Comment } = req.body;
    
    console.log('Parsed fields:', {
        OriginalSubmission: OriginalSubmission,
        MarkerID: MarkerID,
        UserID: UserID,
        Comment: Comment
    });

    // Check if fields exist, regardless of their value
    if (OriginalSubmission === undefined || MarkerID === undefined || UserID === undefined || Comment === undefined) {
        console.log('Validation failed. Missing fields:', {
            hasOriginalSubmission: OriginalSubmission !== undefined,
            hasMarkerID: MarkerID !== undefined,
            hasUserID: UserID !== undefined,
            hasComment: Comment !== undefined
        });
        return res.status(400).json({ 
            error: 'Missing required fields',
            received: req.body,
            required: { 
                OriginalSubmission: 'boolean', 
                MarkerID: 'number', 
                UserID: 'number', 
                Comment: 'string' 
            }
        });
    }

    // Convert OriginalSubmission to boolean if it's a string
    const originalSubmission = OriginalSubmission === 'true' || OriginalSubmission === true ? 1 : 0;

    const commentData = {
        OriginalSubmission: originalSubmission,
        MarkerID: parseInt(MarkerID),
        UserID: parseInt(UserID),
        Comment: Comment.trim()
    };

    console.log('Processed comment data:', commentData);

    Comments.createComment(commentData)
        .then(result => {
            console.log('Comment created successfully:', result);
            res.status(201).json({ 
                message: 'Comment created successfully',
                commentId: result.insertId
            });
        })
        .catch(error => {
            console.error('Error creating comment:', error);
            res.status(500).json({ error: 'Failed to create comment' });
        });
};

module.exports = {
    getAllComments,
    getCommentById,
    getCommentsByMarker,
    getCommentsByUser,
    createComment
};
