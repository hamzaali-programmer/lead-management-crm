import { useState } from 'react';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import { ACTIVITY_TYPES, FOLLOW_UP_STATUS } from '../../utils/constants';
import { toInputDate } from '../../utils/dateHelpers';

const initialState = {
  activity_type: '',
  note: '',
  activity_date: toInputDate(new Date()), // default: aaj ki date
  next_follow_up_date: '',
  follow_up_status: '',
};

function CommunicationForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.activity_type) errs.activity_type = 'Activity Type is required';
    if (!form.note.trim()) errs.note = 'Note is required';
    if (!form.activity_date) errs.activity_date = 'Activity Date is required';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    onSubmit(form, () => setForm(initialState)); // save ke baad form reset
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <SelectField label="Activity Type" name="activity_type" value={form.activity_type} onChange={handleChange} options={ACTIVITY_TYPES} error={errors.activity_type} required />
        <InputField label="Activity Date" name="activity_date" type="date" value={form.activity_date} onChange={handleChange} error={errors.activity_date} required />
        <InputField label="Next Follow-up Date" name="next_follow_up_date" type="date" value={form.next_follow_up_date} onChange={handleChange} />
        <SelectField label="Follow-up Status" name="follow_up_status" value={form.follow_up_status} onChange={handleChange} options={FOLLOW_UP_STATUS} />
      </div>
      <div className="form-group" style={{ marginTop: 16 }}>
        <label>Communication Note <span className="req">*</span></label>
        <textarea
          name="note"
          rows="3"
          value={form.note}
          onChange={handleChange}
          className={errors.note ? 'error' : ''}
          placeholder="What was discussed..."
        />
        {errors.note && <div className="error-msg">{errors.note}</div>}
      </div>
      <div style={{ marginTop: 14 }}>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : 'Add Note'}
        </button>
      </div>
    </form>
  );
}

export default CommunicationForm;