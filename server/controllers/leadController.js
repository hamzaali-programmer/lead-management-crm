const Lead = require('../models/leadModel');

const getLeads = async (req, res, next) => {
  try {
    const leads = await Lead.getAllLeads();
    res.json(leads);
  } catch (err) { next(err); }
};

const getLead = async (req, res, next) => {
  try {
    const lead = await Lead.getLeadById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json(lead);
  } catch (err) { next(err); }
};

const createLead = async (req, res, next) => {
  try {
    const required = ['practice_name', 'contact_person', 'phone', 'email', 'state',
      'specialty', 'lead_source', 'service_type', 'lead_status', 'stage', 'priority', 'sales_rep'];
    const missing = required.filter(f => !req.body[f]);
    if (missing.length) {
      return res.status(400).json({ message: `Missing required fields: ${missing.join(', ')}` });
    }
    const result = await Lead.createLead(req.body);
    res.status(201).json({ message: 'Lead created successfully', ...result });
  } catch (err) { next(err); }
};

const updateLead = async (req, res, next) => {
  try {
    const lead = await Lead.getLeadById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    await Lead.updateLead(req.params.id, req.body);
    res.json({ message: 'Lead updated successfully' });
  } catch (err) { next(err); }
};

const deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.getLeadById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    await Lead.deleteLead(req.params.id);
    res.json({ message: 'Lead deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { getLeads, getLead, createLead, updateLead, deleteLead };