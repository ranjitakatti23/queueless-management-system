// Props: title, value, icon (a React element), color ('blue' | 'amber' | 'green' | 'red')
function StatCard({ title, value, icon, color = 'blue' }) {
  return (
    <div className="card stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}

export default StatCard;
