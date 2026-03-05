const Markers = require('../models/Markers');

const getActiveMarkers = async (req, res) => {
    try {
        const markers = await Markers.getActiveMarkers();
        res.status(200).json(markers);
    } catch (error) {
        console.error('Error fetching active markers:', error);
        res.status(500).json({ error: 'Failed to fetch active markers' });
    }
};

const getMarkerReactions = async (req, res) => {
    const { MarkerID } = req.params;

    if (!MarkerID) {
        return res.status(400).json({ error: 'MarkerID is required' });
    }

    try {
        const reactions = await Markers.getMarkerReactions(MarkerID);
        res.status(200).json(reactions);
    } catch (error) {
        console.error('Error fetching marker reactions:', error);
        res.status(500).json({ error: 'Failed to fetch marker reactions' });
    }
}

// In controllers/markerController.js
const getUserVoteOnMarker = async (req, res) => {
    try {
        const { MarkerID, UserID } = req.params;

        // Validate inputs
        if (!MarkerID || !UserID) {
            return res.status(400).json({
                error: "Missing parameters",
                required: { MarkerID: "number", UserID: "number" }
            });
        }

        const reaction = await Markers.getUserVoteOnMarker(MarkerID, UserID);

        // Return just the vote type or null
        res.status(200).json(reaction?.Type || null);

    } catch (error) {
        console.error("Vote fetch error:", error);
        res.status(500).json({
            error: "Database error",
            details: error.message
        });
    }
};


module.exports = {
    getActiveMarkers,
    getMarkerReactions,
    getUserVoteOnMarker,
};

