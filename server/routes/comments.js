const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

router.get('/', commentController.getAllComments);

router.get('/:CommentID', commentController.getCommentById);

router.get('/marker/:MarkerID', commentController.getCommentsByMarker);

router.get('/user/:UserID', commentController.getCommentsByUser);


router.post('/', commentController.createComment);

module.exports = router;
