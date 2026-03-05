//const { act } = require('react');
const reactionModel = require('../models/Reaction');

const addMarkerReaction = async (req, res) => {
    const { UserID, MarkerID, Type } = req.body;

    if (!UserID || !MarkerID || !Type) {
        return res.status(400).json({
            error: 'Missing required fields', 
            required: {
                MarkerID: 'In request body', 
                UserID: 'In request body',
                Type: "'Upvote' or 'Downvote'"
            }
        });
    }

    try {
        const existingVote = await reactionModel.getExistingMarkerVote(UserID, MarkerID);


        if (existingVote && existingVote.Type === Type) {
            await reactionModel.removeReaction(existingVote.ReactionID);
            return res.json({ action: 'removed' }); 
        }

        if (existingVote) {
            await reactionModel.removeReaction(existingVote.ReactionID);
        }

        await reactionModel.insertMarkerReaction(UserID, MarkerID, Type);
        res.json({
            action: existingVote ? 'changed' : 'added' 
        });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            error: 'Vote failed', 
            details: error.message
        });
    }
};


const addCommentReaction = (req, res) => {
    const { UserID, CommentID, Type, MarkerID } = req.body;

    if (!UserID || !CommentID || !Type || !MarkerID) {
        return res.status(400).send('Missing required fields');
    }

    reactionModel.insertCommentReaction(UserID, CommentID, Type, MarkerID)
        .then(result => res.status(201).json({ message: 'Reaction added', id: result.insertId }))
        .catch(err => {
            console.error('Insert failed:', err.message);
            res.status(500).send('Server error while inserting reaction');
        });
}


module.exports = {
    addMarkerReaction,
    addCommentReaction
};