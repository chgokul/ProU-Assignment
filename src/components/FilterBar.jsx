const statuses = ['All', 'Pending', 'In Progress', 'Completed'];

function FilterBar({ statusFilter, onChangeFilter }) {
  return (
    <div
      style={{
        background: 'var(--card-bg)',
        padding: '10px 16px',
        borderRadius: '12px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
        border: '1px solid var(--card-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginTop: '4px',
      }}
    >
      <span
        style={{
          fontWeight: 500,
          fontSize: '14px',
          color: 'var(--muted-text)',
        }}
      >
        Filter by status:
      </span>
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => onChangeFilter(status)}
          style={{
            padding: '6px 12px',
            borderRadius: '999px',
            border: '1px solid var(--card-border)',
            background:
              statusFilter === status
                ? 'var(--button-active)'
                : 'var(--button-bg)',
            color:
              statusFilter === status
                ? 'var(--button-active-text)'
                : 'var(--button-text)',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          {status}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
