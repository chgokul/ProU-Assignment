function DashboardSummary({
  totalTasks,
  completedCount,
  pendingCount,
  inProgressCount,
  completedPercent,
}) {
  const cardStyle = {
    background: 'var(--card-bg)',
    padding: '16px',
    borderRadius: '16px',
    boxShadow: 'var(--card-shadow)',
    border: '1px solid var(--card-border)',
  };

  const labelStyle = {
    margin: 0,
    fontSize: '14px',
    color: 'var(--muted-text)',
  };

  const valueStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    marginTop: '6px',
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        gap: '12px',
        marginBottom: '16px',
      }}
    >
      <div style={cardStyle}>
        <h3 style={labelStyle}>Total Tasks</h3>
        <p style={valueStyle}>{totalTasks}</p>
      </div>
      <div style={cardStyle}>
        <h3 style={labelStyle}>Completed</h3>
        <p style={valueStyle}>{completedCount}</p>
      </div>
      <div style={cardStyle}>
        <h3 style={labelStyle}>In Progress</h3>
        <p style={valueStyle}>{inProgressCount}</p>
      </div>
      <div style={cardStyle}>
        <h3 style={labelStyle}>Pending</h3>
        <p style={valueStyle}>{pendingCount}</p>
        <p
          style={{
            marginTop: '4px',
            fontSize: '13px',
            color: 'var(--muted-text)',
          }}
        >
          Completed: {completedPercent}%
        </p>
      </div>
    </div>
  );
}

export default DashboardSummary;
