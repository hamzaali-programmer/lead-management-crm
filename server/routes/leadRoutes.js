const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const commController = require('../controllers/communicationController');

router.get('/', leadController.getLeads);
router.get('/:id', leadController.getLead);
router.post('/', leadController.createLead);
router.put('/:id', leadController.updateLead);
router.delete('/:id', leadController.deleteLead);

// Communication routes (nested under leads)
router.get('/:id/communications', commController.getCommunications);
router.post('/:id/communications', commController.createCommunication);

module.exports = router;