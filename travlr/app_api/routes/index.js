var express = require('express');
var router = express.Router();
var ctrlTrips = require('../controllers/trips');

router.get('/trips', ctrlTrips.tripsList);

module.exports = router;