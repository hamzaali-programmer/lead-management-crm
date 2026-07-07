import { formatDate } from '../../utils/dateHelpers';

function CommunicationTable({ communications }) {
  if (communications.length === 0) {
    return (
      <div className="empty-state">
        <p>No communication notes yet. Add your first interaction above.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Activity Date</th>
            <th>Activity Type</th>
            <th>Note</th>
            <th>Next Follow-up</th>
            <th>Follow-up Status</th>
          </tr>
        </thead>
        <tbody>
          {communications.map((c) => (
            <tr key={c.id}>
              <td>{formatDate(c.activity_date)}</td>
              <td>{c.activity_type}</td>
              <td style={{ whiteSpace: 'normal', minWidth: 260 }}>{c.note}</td>
              <td>{formatDate(c.next_follow_up_date)}</td>
              <td>{c.follow_up_status || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CommunicationTable;