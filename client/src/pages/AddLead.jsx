import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeadForm from '../components/leads/LeadForm';
import Toast from '../components/common/Toast';
import { createLead } from '../services/api';

function AddLead() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await createLead(formData);
      // Success — list pe wapis jao (message ke saath)
      navigate('/', { state: { toast: 'Lead created successfully' } });
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to create lead', type: 'error' });
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Add New Lead</h1>
      </div>
      <LeadForm onSubmit={handleSubmit} submitting={submitting} />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default AddLead;