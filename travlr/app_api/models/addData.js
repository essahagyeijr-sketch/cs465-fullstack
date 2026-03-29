const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

require('./db');

const Trip = mongoose.model('trips');

const trips = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../../data/trips.json'), 'utf8')
);

const seedDB = async () => {
  try {
    await Trip.deleteMany({});
    console.log('Old trip data removed');

    await Trip.insertMany(trips);
    console.log('Trip data loaded successfully');

    mongoose.connection.close();
  } catch (err) {
    console.log(err);
    mongoose.connection.close();
  }
};

seedDB();