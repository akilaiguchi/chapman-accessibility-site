const express = require('express');
const router = express.Router();
const markerController = require('../controllers/markerController');

router.get('/', markerController.getActiveMarkers);
router.get('/:MarkerID/reactions', markerController.getMarkerReactions);
router.get('/:MarkerID/user-vote/:UserID', markerController.getUserVoteOnMarker);

module.exports = router;
