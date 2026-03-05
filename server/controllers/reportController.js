const reportModel = require('../models/Report');

const createReport = (req, res) => {
    const { UserID, Latitude, Longitude, TypeID, SiteID, Description } = req.body;

    if (!UserID || !Latitude || !Longitude || !TypeID || !SiteID || !Description) {
        return res.status(400).send('Missing required fields');
    }

    reportModel.insertReport(UserID, Latitude, Longitude, TypeID, SiteID, Description)
        .then(result => res.status(201).json({ message: 'Report submitted', id: result.insertId }))
        .catch(err => {
            console.error('Insert failed:', err.message);
            res.status(500).send('Server error while inserting report');
        });
};

module.exports = {
    createReport,
};
