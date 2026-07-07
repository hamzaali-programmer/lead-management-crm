function InputField({ label, name, value, onChange, error, required, type = 'text', ...rest }) {
  return (
    <div className="form-group">
      <label>
        {label} {required && <span className="req">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value ?? ''}
        onChange={onChange}
        className={error ? 'error' : ''}
        {...rest}
      />
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}

export default InputField;