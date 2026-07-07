import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LeadForm from '../components/leads/LeadForm';
import Toast from '../components/common/Toast';
import { getLead, updateLead } from '../services/api';

function EditLead() {
  const { id } = useParams(); // URL se lead ka id: /leads/5/edit → id = 5
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  // Pehle existing data load karo taake form pre-filled ho
  useEffect(() => {
    getLead(id)
      .then((res) => setLead(res.data))
      .catch(() => setToast({ message: 'Failed to load lead', type: 'error' }))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await updateLead(id, formData);
      navigate('/', { state: { toast: 'Lead updated successfully' } });
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to update lead', type: 'error' });
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Loading lead...</div>;
  if (!lead) return <div className="empty-state">Lead not found</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Edit Lead — {lead.lead_id}</h1>
      </div>
      <LeadForm initialData={lead} onSubmit={handleSubmit} submitting={submitting} />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default EditLead;