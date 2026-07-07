import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLead, getCommunications, addCommunication } from '../services/api';
import LeadDetailsCard from '../components/leads/LeadDetailsCard';
import CommunicationForm from '../components/communications/CommunicationForm';
import CommunicationTable from '../components/communications/CommunicationTable';
import Badge from '../components/common/Badge';
import Toast from '../components/common/Toast';
import { formatDate, daysSince, getAgingBucket } from '../utils/dateHelpers';

function LeadDetails() {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [communications, setCommunications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  // Lead + communications dono ek saath load karo
  const fetchAll = async () => {
    try {
      const [leadRes, commRes] = await Promise.all([
        getLead(id),
        getCommunications(id),
      ]);
      setLead(leadRes.data);
      setCommunications(commRes.data);
    } catch (err) {
      setToast({ message: 'Failed to load lead details', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [id]);

  const handleAddNote = async (formData, resetForm) => {
    try {
      setSubmitting(true);
      await addCommunication(id, formData);
      setToast({ message: 'Communication note added', type: 'success' });
      resetForm();
      // Dobara fetch — taake Last Activity, Next Follow-up sab auto-update ho
      await fetchAll();
    } catch (err) {
      setToast({ message: 'Failed to add note', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Loading lead details...</div>;
  if (!lead) return <div className="empty-state">Lead not found</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>{lead.practice_name} <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>({lead.lead_id})</span></h1>
          <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
            <Badge value={lead.lead_status} />
            <Badge value={lead.priority} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/" className="btn btn-secondary">← Back</Link>
          <Link to={`/leads/${lead.id}/edit`} className="btn btn-primary">✏️ Edit</Link>
        </div>
      </div>

      <LeadDetailsCard
        title="Client Information"
        items={[
          { label: 'Practice Name', value: lead.practice_name },
          { label: 'DBA Name', value: lead.dba_name },
          { label: 'Group NPI', value: lead.group_npi },
          { label: 'TAX ID', value: lead.tax_id },
          { label: 'Address', value: lead.address },
          { label: 'City', value: lead.city },
          { label: 'State', value: lead.state },
          { label: 'Zip Code', value: lead.zip_code },
          { label: 'Contact Person', value: lead.contact_person },
          { label: 'Designation', value: lead.designation },
          { label: 'Phone', value: lead.phone },
          { label: 'Email', value: lead.email },
        ]}
      />

      <LeadDetailsCard
        title="Practice Information"
        items={[
          { label: 'Specialty', value: lead.specialty },
          { label: 'Number of Providers', value: lead.number_of_providers },
          { label: 'Platform', value: lead.platform },
          { label: 'Average Collection', value: lead.average_collection ? `$${Number(lead.average_collection).toLocaleString()}` : '-' },
        ]}
      />

      <LeadDetailsCard
        title="Lead Information"
        items={[
          { label: 'Lead Source', value: lead.lead_source },
          { label: 'Service Type', value: lead.service_type },
          { label: 'Lead Status', value: lead.lead_status },
          { label: 'Stage', value: lead.stage },
          { label: 'Priority', value: lead.priority },
          { label: 'Sales Rep', value: lead.sales_rep },
          { label: 'Created Date', value: formatDate(lead.created_date) },
          { label: 'Last Activity', value: formatDate(lead.last_activity_date) },
          { label: 'Next Follow-up', value: formatDate(lead.next_follow_up_date) },
          { label: 'Days Since Activity', value: daysSince(lead.last_activity_date) ?? '-' },
          { label: 'Follow-up Status', value: lead.follow_up_status },
          { label: 'Aging Bucket', value: getAgingBucket(lead.created_date) },
        ]}
      />

      <div className="card">
        <div className="card-title">Add Communication</div>
        <CommunicationForm onSubmit={handleAddNote} submitting={submitting} />
      </div>

      <div className="card">
        <div className="card-title">Communication History ({communications.length})</div>
        <CommunicationTable communications={communications} />
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default LeadDetails;