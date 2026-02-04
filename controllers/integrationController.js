const User = require('../models/User');
const axios = require('axios');



exports.saveSettings = async (req, res) => {
    try {
        const { freshdeskDomain, freshdeskApiKey, hubspotAccessToken } = req.body;
        await User.findByIdAndUpdate(req.user.id, { freshdeskDomain, freshdeskApiKey, hubspotAccessToken });
        res.json({ message: 'Settings saved' });
    } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getTickets = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user.freshdeskApiKey) return res.status(400).json({ message: 'Freshdesk not connected' });
        const response = await axios.get(`https://${user.freshdeskDomain}/api/v2/tickets?include=requester`, {
            auth: { username: user.freshdeskApiKey, password: 'X' }
        });
        res.json(response.data);
    } catch (error) { res.status(500).json({ error: 'Error fetching tickets' }); }
};

exports.getTicketDetails = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const { id } = req.params;
        const ticketRes = await axios.get(`https://${user.freshdeskDomain}/api/v2/tickets/${id}?include=requester`, {
            auth: { username: user.freshdeskApiKey, password: 'X' }
        });
        const convRes = await axios.get(`https://${user.freshdeskDomain}/api/v2/tickets/${id}/conversations`, {
            auth: { username: user.freshdeskApiKey, password: 'X' }
        });
        res.json({ ticket: ticketRes.data, conversations: convRes.data });
    } catch (error) { res.status(500).json({ error: 'Error fetching details' }); }
};

exports.checkHubSpot = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const { email } = req.body;
        if (!user.hubspotAccessToken) return res.json({ found: false, message: 'HubSpot not connected' });

        const searchRes = await axios.post('https://api.hubapi.com/crm/v3/objects/contacts/search', {
            filterGroups: [{ filters: [{ propertyName: 'email', operator: 'EQ', value: email }] }],
            properties: ['firstname', 'lastname', 'email', 'phone', 'company', 'lifecyclestage']
        }, { headers: { Authorization: `Bearer ${user.hubspotAccessToken}` } });

        if (searchRes.data.total > 0) {
            res.json({ found: true, contact: searchRes.data.results[0] });
        } else {
            res.json({ found: false });
        }
    } catch (error) { res.status(500).json({ error: 'HubSpot Error' }); }
};