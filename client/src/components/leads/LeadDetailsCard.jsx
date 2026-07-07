function LeadDetailsCard({ title, items }) {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div className="detail-grid">
        {items.map(({ label, value }) => (
          <div className="detail-item" key={label}>
            <div className="label">{label}</div>
            <div className="value">{value ?? '-'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LeadDetailsCard;