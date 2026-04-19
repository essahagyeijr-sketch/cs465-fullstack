const express = require('express');
const router = express.Router();

const jwt = require('express-jwt');

// Controllers
const tripController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// JWT Protection
const auth = jwt({
    secret: "MY_SECRET_KEY",
    userProperty: "payload",
    algorithms: ['HS256']
});

// ---------- LOGIN ----------
router.post('/login', authController.login);

// ---------- PUBLIC ROUTES ----------
router.get('/trips', tripController.tripsList);
router.get('/trips/:tripCode', tripController.tripsFindByCode);

// ---------- PROTECTED ADMIN ROUTES ----------
router.post('/trips', auth, tripController.tripsAddTrip);
router.put('/trips/:tripCode', auth, tripController.tripsUpdateTrip);
router.delete('/trips/:tripCode', auth, tripController.tripsDeleteTrip);

module.exports = router;