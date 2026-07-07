import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import { validateLead } from '../../utils/validation';
import {
  LEAD_STATUS, STAGES, PRIORITIES, SPECIALTIES,
  LEAD_SOURCES, SALES_REPS, STATES, SERVICE_TYPES,
} from '../../utils/constants';

const initialState = {
  practice_name: '', dba_name: '', group_npi: '', tax_id: '',
  address: '', city: '', state: '', zip_code: '',
  contact_person: '', designation: '', phone: '', email: '',
  specialty: '', number_of_providers: '', platform: '', average_collection: '',
  lead_source: '', service_type: '', lead_status: 'Open',
  stage: 'New', priority: 'Medium', sales_rep: '',
};

function LeadForm({ initialData, onSubmit, submitting }) {
  const navigate = useNavigate();
  // Edit mode: initialData aayega; Add mode: khali form
  const [form, setForm] = useState(initialData || initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Jaise hi user field theek kare, error hata do — better UX
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // page reload rokna
    const validationErrors = validateLead(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return; // errors hain to submit mat karo
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* ===== Client Information ===== */}
      <div className="card">
        <div className="card-title">Client Information</div>
        <div className="form-grid">
          <InputField label="Practice Name" name="practice_name" value={form.practice_name} onChange={handleChange} error={errors.practice_name} required />
          <InputField label="DBA Name" name="dba_name" value={form.dba_name} onChange={handleChange} />
          <InputField label="Group NPI" name="group_npi" value={form.group_npi} onChange={handleChange} error={errors.group_npi} placeholder="10 digits" />
          <InputField label="TAX ID" name="tax_id" value={form.tax_id} onChange={handleChange} error={errors.tax_id} placeholder="9 digits" />
          <InputField label="Address" name="address" value={form.address} onChange={handleChange} />
          <InputField label="City" name="city" value={form.city} onChange={handleChange} />
          <SelectField label="State" name="state" value={form.state} onChange={handleChange} options={STATES} error={errors.state} required />
          <InputField label="Zip Code" name="zip_code" value={form.zip_code} onChange={handleChange} error={errors.zip_code} />
          <InputField label="Contact Person" name="contact_person" value={form.contact_person} onChange={handleChange} error={errors.contact_person} required />
          <InputField label="Designation" name="designation" value={form.designation} onChange={handleChange} />
          <InputField label="Phone" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} required />
          <InputField label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} required />
        </div>
      </div>

      {/* ===== Practice Information ===== */}
      <div className="card">
        <div className="card-title">Practice Information</div>
        <div className="form-grid">
          <SelectField label="Specialty" name="specialty" value={form.specialty} onChange={handleChange} options={SPECIALTIES} error={errors.specialty} required />
          <InputField label="Number of Providers" name="number_of_providers" value={form.number_of_providers} onChange={handleChange} error={errors.number_of_providers} />
          <InputField label="Platform" name="platform" value={form.platform} onChange={handleChange} placeholder="e.g. Athena, eCW" />
          <InputField label="Average Collection" name="average_collection" value={form.average_collection} onChange={handleChange} error={errors.average_collection} placeholder="e.g. 50000" />
        </div>
      </div>

      {/* ===== Lead Information ===== */}
      <div className="card">
        <div className="card-title">Lead Information</div>
        <div className="form-grid">
          <SelectField label="Lead Source" name="lead_source" value={form.lead_source} onChange={handleChange} options={LEAD_SOURCES} error={errors.lead_source} required />
          <SelectField label="Service Type" name="service_type" value={form.service_type} onChange={handleChange} options={SERVICE_TYPES} error={errors.service_type} required />
          <SelectField label="Lead Status" name="lead_status" value={form.lead_status} onChange={handleChange} options={LEAD_STATUS} error={errors.lead_status} required />
          <SelectField label="Stage" name="stage" value={form.stage} onChange={handleChange} options={STAGES} error={errors.stage} required />
          <SelectField label="Priority" name="priority" value={form.priority} onChange={handleChange} options={PRIORITIES} error={errors.priority} required />
          <SelectField label="Sales Rep" name="sales_rep" value={form.sales_rep} onChange={handleChange} options={SALES_REPS} error={errors.sales_rep} required />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : 'Save Lead'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );
}

export default LeadForm;