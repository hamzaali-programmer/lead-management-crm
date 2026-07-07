const pool = require('../config/db');

const getByLeadId = async (leadId) => {
  const [rows] = await pool.query(
    'SELECT * FROM communications WHERE lead_id = ? ORDER BY activity_date DESC, id DESC',
    [leadId]
  );
  return rows;
};

const create = async (leadId, data) => {
  const [result] = await pool.query(
    `INSERT INTO communications (lead_id, activity_type, note, activity_date, next_follow_up_date, follow_up_status)
     VALUES (?,?,?,?,?,?)`,
    [leadId, data.activity_type, data.note, data.activity_date,
     data.next_follow_up_date || null, data.follow_up_status || null]
  );
  return { id: result.insertId };
};

module.exports = { getByLeadId, create };