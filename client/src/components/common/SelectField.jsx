function SelectField({ label, name, value, onChange, options, error, required, placeholder = 'Select...' }) {
  return (
    <div className="form-group">
      <label>
        {label} {required && <span className="req">*</span>}
      </label>
      <select
        name={name}
        value={value ?? ''}
        onChange={onChange}
        className={error ? 'error' : ''}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}

export default SelectField;