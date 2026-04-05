const Trip = require('../models/travlr');

const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({});
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json(err);
  }
};

const tripsFindCode = async (req, res) => {
  try {
    const trips = await Trip.find({ code: req.params.tripCode });

    if (!trips || trips.length === 0) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  tripsList,
  tripsFindCode
};