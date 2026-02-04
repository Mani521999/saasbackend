const express = require('express');
const router = express.Router();
const { saveSettings, getTickets, getTicketDetails, checkHubSpot } = require('../controllers/integrationController');
const { getLogs } = require('../controllers/webhookController');
const jwt = require('jsonwebtoken');

/** Middleware */
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ msg: 'No token' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) { res.status(400).json({ msg: 'Invalid Token' }); }
};

/** Routes */
router.post('/settings', auth, saveSettings);
router.get('/tickets', auth, getTickets);
router.get('/tickets/:id', auth, getTicketDetails);
router.post('/hubspot-check', auth, checkHubSpot);
router.get('/webhook-logs', auth, getLogs);

module.exports = router;

/**
 * mongodb+srv://SAAS:<03wplmUzZahdBvEM>@cluster00.vqnattp.mongodb.net/?appName=Cluster00
 * 03wplmUzZahdBvEM
 * saimanis8418_db_user
 */