const WebhookLog = require('../models/WebhookLog');
exports.handleWebhook = async (req, res) => {
    try {
        const log = new WebhookLog({ eventType: 'Freshdesk Event', payload: req.body });
        await log.save();
        res.status(200).send('Received');
    } catch (error) { res.status(500).send('Error'); }
};
exports.getLogs = async (req, res) => {
    try {
        const logs = await WebhookLog.find().sort({ timestamp: -1 });
        res.json(logs);
    } catch (error) { res.status(500).json({ error: 'Error fetching logs' }); }
};