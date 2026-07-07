import { Link } from 'react-router-dom';
import Badge from '../common/Badge';
import { formatDate, daysSince, getAgingBucket } from '../../utils/dateHelpers';

function LeadTable({ leads, onDelete }) {
  if (leads.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>

        <h3>No Leads Found</h3>

        <p>
          Try changing the filters or add a new lead to get started.
        </p>

        <Link
          to="/leads/new"
          className="btn btn-primary"
          style={{ marginTop: '20px' }}
        >
          + Add New Lead
        </Link>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Lead ID</th>
            <th>Practice / Contact</th>
            <th>Specialty</th>
            <th>State</th>
            <th>Lead Source</th>
            <th>Service Type</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Sales Rep</th>
            <th>Created</th>
            <th>Last Activity</th>
            <th>Next Follow-up</th>
            <th>Days Since Activity</th>
            <th>Follow-up Status</th>
            <th>Aging</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>
                <strong>{lead.lead_id}</strong>
              </td>

              <td>
                <div className="practice-cell">
                  {lead.practice_name}
                </div>

                <div className="sub-text">
                  {lead.contact_person}
                </div>
              </td>

              <td>{lead.specialty}</td>

              <td>{lead.state}</td>

              <td>{lead.lead_source}</td>

              <td>{lead.service_type}</td>

              <td>
                <Badge value={lead.lead_status} />
              </td>

              <td>
                <Badge value={lead.priority} />
              </td>

              <td>{lead.sales_rep}</td>

              <td>{formatDate(lead.created_date)}</td>

              <td>{formatDate(lead.last_activity_date)}</td>

              <td>{formatDate(lead.next_follow_up_date)}</td>

              <td>{daysSince(lead.last_activity_date) ?? '-'}</td>

              <td>{lead.follow_up_status || '-'}</td>

              <td>{getAgingBucket(lead.created_date)}</td>

              <td>
                <div
                  style={{
                    display: 'flex',
                    gap: '6px',
                    flexWrap: 'wrap',
                  }}
                >
                  <Link
                    to={`/leads/${lead.id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    View
                  </Link>

                  <Link
                    to={`/leads/${lead.id}/edit`}
                    className="btn btn-secondary btn-sm"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(lead)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeadTable;