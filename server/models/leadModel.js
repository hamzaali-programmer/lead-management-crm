const pool = require('../config/db');

// Next Lead ID generate karo: L-0001, L-0002...
const getNextLeadId = async () => {
  const [rows] = await pool.query(
    "SELECT lead_id FROM leads ORDER BY id DESC LIMIT 1"
  );
  if (rows.length === 0) return 'L-0001';
  const lastNum = parseInt(rows[0].lead_id.split('-')[1], 10);
  return 'L-' + String(lastNum + 1).padStart(4, '0');
};

// Saare leads + unki latest activity info
const getAllLeads = async () => {
  const [rows] = await pool.query(`
    SELECT l.*,
      (SELECT MAX(c.activity_date) FROM communications c WHERE c.lead_id = l.id) AS last_activity_date,
      (SELECT c.next_follow_up_date FROM communications c 
        WHERE c.lead_id = l.id ORDER BY c.activity_date DESC, c.id DESC LIMIT 1) AS next_follow_up_date,
      (SELECT c.follow_up_status FROM communications c 
        WHERE c.lead_id = l.id ORDER BY c.activity_date DESC, c.id DESC LIMIT 1) AS follow_up_status
    FROM leads l
    ORDER BY l.id DESC
  `);
  return rows;
};

const getLeadById = async (id) => {
  const [rows] = await pool.query(`
    SELECT l.*,
      (SELECT MAX(c.activity_date) FROM communications c WHERE c.lead_id = l.id) AS last_activity_date,
      (SELECT c.next_follow_up_date FROM communications c 
        WHERE c.lead_id = l.id ORDER BY c.activity_date DESC, c.id DESC LIMIT 1) AS next_follow_up_date,
      (SELECT c.follow_up_status FROM communications c 
        WHERE c.lead_id = l.id ORDER BY c.activity_date DESC, c.id DESC LIMIT 1) AS follow_up_status
    FROM leads l WHERE l.id = ?
  `, [id]);
  return rows[0];
};

const createLead = async (data) => {
  const leadId = await getNextLeadId();
  const [result] = await pool.query(
    `INSERT INTO leads (lead_id, practice_name, dba_name, group_npi, tax_id, address, city, state, zip_code,
      contact_person, designation, phone, email, specialty, number_of_providers, platform, average_collection,
      lead_source, service_type, lead_status, stage, priority, sales_rep)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [leadId, data.practice_name, data.dba_name || null, data.group_npi || null, data.tax_id || null,
     data.address || null, data.city || null, data.state, data.zip_code || null,
     data.contact_person, data.designation || null, data.phone, data.email,
     data.specialty, data.number_of_providers || null, data.platform || null, data.average_collection || null,
     data.lead_source, data.service_type, data.lead_status, data.stage, data.priority, data.sales_rep]
  );
  return { id: result.insertId, lead_id: leadId };
};

const updateLead = async (id, data) => {
  await pool.query(
    `UPDATE leads SET practice_name=?, dba_name=?, group_npi=?, tax_id=?, address=?, city=?, state=?, zip_code=?,
      contact_person=?, designation=?, phone=?, email=?, specialty=?, number_of_providers=?, platform=?,
      average_collection=?, lead_source=?, service_type=?, lead_status=?, stage=?, priority=?, sales_rep=?
     WHERE id=?`,
    [data.practice_name, data.dba_name || null, data.group_npi || null, data.tax_id || null,
     data.address || null, data.city || null, data.state, data.zip_code || null,
     data.contact_person, data.designation || null, data.phone, data.email,
     data.specialty, data.number_of_providers || null, data.platform || null, data.average_collection || null,
     data.lead_source, data.service_type, data.lead_status, data.stage, data.priority, data.sales_rep, id]
  );
};

const deleteLead = async (id) => {
  await pool.query('DELETE FROM leads WHERE id = ?', [id]);
};

module.exports = { getAllLeads, getLeadById, createLead, updateLead, deleteLead };