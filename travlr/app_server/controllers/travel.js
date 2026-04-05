const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json'
  }
};

const travel = async (req, res) => {
  try {
    const response = await fetch(tripsEndpoint, options);
    const trips = await response.json();

    res.render('travel', {
      title: 'Travel',
      trips: trips
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

module.exports = {
  travel
};