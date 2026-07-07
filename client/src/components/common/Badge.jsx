const colorMap = {
  // Lead Status
  'Open': 'blue', 'Won': 'green', 'Lost': 'red', 'On Hold': 'yellow', 'Invalid': 'gray',
  // Priority
  'High': 'red', 'Medium': 'orange', 'Low': 'green',
};

function Badge({ value }) {
  const color = colorMap[value] || 'gray';
  return <span className={`badge badge-${color}`}>{value}</span>;
}

export default Badge;