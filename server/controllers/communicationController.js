const Communication = require('../models/communicationModel');
const Lead = require('../models/leadModel');

const getCommunications = async (req, res, next) => {
  try {
    const comms = await Communication.getByLeadId(req.params.id);
    res.json(comms);
  } catch (err) { next(err); }
};

const createCommunication = async (req, res, next) => {
  try {
    const lead = await Lead.getLeadById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    const { activity_type, note, activity_date } = req.body;
    if (!activity_type || !note || !activity_date) {
      return res.status(400).json({ message: 'activity_type, note and activity_date are required' });
    }
    const result = await Communication.create(req.params.id, req.body);
    res.status(201).json({ message: 'Communication added successfully', ...result });
  } catch (err) { next(err); }
};

module.exports = { getCommunications, createCommunication };