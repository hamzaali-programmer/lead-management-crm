import SelectField from '../common/SelectField';
import {
  LEAD_STATUS, STAGES, PRIORITIES, SPECIALTIES,
  LEAD_SOURCES, SALES_REPS, STATES, SERVICE_TYPES,
} from '../../utils/constants';

function LeadFilters({ filters, onChange, onClear }) {
  const handle = (e) => onChange({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="card">
      <div className="filters-grid">
        <SelectField label="Lead Status" name="lead_status" value={filters.lead_status} onChange={handle} options={LEAD_STATUS} placeholder="All" />
        <SelectField label="Stage" name="stage" value={filters.stage} onChange={handle} options={STAGES} placeholder="All" />
        <SelectField label="Priority" name="priority" value={filters.priority} onChange={handle} options={PRIORITIES} placeholder="All" />
        <SelectField label="Specialty" name="specialty" value={filters.specialty} onChange={handle} options={SPECIALTIES} placeholder="All" />
        <SelectField label="Lead Source" name="lead_source" value={filters.lead_source} onChange={handle} options={LEAD_SOURCES} placeholder="All" />
        <SelectField label="Sales Rep" name="sales_rep" value={filters.sales_rep} onChange={handle} options={SALES_REPS} placeholder="All" />
        <SelectField label="State" name="state" value={filters.state} onChange={handle} options={STATES} placeholder="All" />
        <SelectField label="Service Type" name="service_type" value={filters.service_type} onChange={handle} options={SERVICE_TYPES} placeholder="All" />
      </div>
      <div style={{ marginTop: 14 }}>
        <button className="btn btn-secondary btn-sm" onClick={onClear}>Clear Filters</button>
      </div>
    </div>
  );
}

export default LeadFilters;