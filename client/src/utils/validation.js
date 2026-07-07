// Ye file har field ko check karti hai aur errors ka object return karti hai
// Agar object khali hai = form valid hai

export const validateLead = (data) => {
  const errors = {};

  // ===== Required text fields =====
  if (!data.practice_name?.trim()) errors.practice_name = 'Practice Name is required';
  if (!data.contact_person?.trim()) errors.contact_person = 'Contact Person is required';

  // ===== Email =====
  if (!data.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address';
  }

  // ===== Phone =====
  if (!data.phone?.trim()) {
    errors.phone = 'Phone is required';
  } else if (!/^[\d\s()+-]{7,20}$/.test(data.phone)) {
    errors.phone = 'Enter a valid phone number';
  }

  // ===== Numeric-only optional fields =====
  if (data.zip_code && !/^\d{5}(-\d{4})?$/.test(data.zip_code)) {
    errors.zip_code = 'Zip Code must be numeric (e.g. 75001)';
  }
  if (data.group_npi && !/^\d{10}$/.test(data.group_npi)) {
    errors.group_npi = 'Group NPI must be a 10-digit number';
  }
  if (data.tax_id && !/^\d{9}$/.test(data.tax_id)) {
    errors.tax_id = 'TAX ID must be a 9-digit number';
  }
  if (data.number_of_providers && (isNaN(data.number_of_providers) || Number(data.number_of_providers) < 1)) {
    errors.number_of_providers = 'Must be a valid number';
  }
  if (data.average_collection && isNaN(data.average_collection)) {
    errors.average_collection = 'Must be a valid amount';
  }

  // ===== Required dropdowns =====
  const requiredDropdowns = {
    state: 'State', specialty: 'Specialty', lead_source: 'Lead Source',
    service_type: 'Service Type', lead_status: 'Lead Status', stage: 'Stage',
    priority: 'Priority', sales_rep: 'Sales Rep',
  };
  for (const [field, label] of Object.entries(requiredDropdowns)) {
    if (!data[field]) errors[field] = `${label} is required`;
  }

  return errors;
};