const buildingModel = require('../models/Buildings');

const getBuildings = (req, res) => {
    buildingModel.getBuildings()
        .then(results => res.status(200).json(results))
        .catch(err => {
            console.error('Failed to fetch buildings:', err.message);
            res.status(500).send('Server error while retrieving buildings');
        });
};

module.exports = {
    getBuildings,
};
