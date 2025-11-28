import { useState } from 'react';

const STATUSES = ['Pending', 'In Progress', 'Completed'];

function TaskForm({ employees, onAddTask }) {
  const [employeeId, setEmployeeId] = useState(
    employees.length > 0 ? employees[0].id : ''
  );
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Pending');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employeeId || !title.trim()) return;

    onAddTask(Number(employeeId), title, status);
    setTitle('');
    setStatus('Pending');
  };

  return (
    <div
      style={{
        background: 'var(--card-bg)',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
        border: '1px solid var(--card-border)',
      }}
    >
      <h2 style={{ marginBottom: '12px', fontSize: '18px' }}>Add New Task</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              marginBottom: '4px',
              color: 'var(--muted-text)',
            }}
          >
            Employee
          </label>
          <select
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '8px',
              border: '1px solid var(--card-border)',
              background: 'var(--card-bg)',
              color: 'var(--text-color)',
            }}
          >
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name} ({emp.role})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              marginBottom: '4px',
              color: 'var(--muted-text)',
            }}
          >
            Task Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '8px',
              border: '1px solid var(--card-border)',
              background: 'var(--card-bg)',
              color: 'var(--text-color)',
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              marginBottom: '4px',
              color: 'var(--muted-text)',
            }}
          >
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '8px',
              border: '1px solid var(--card-border)',
              background: 'var(--card-bg)',
              color: 'var(--text-color)',
            }}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          style={{
            marginTop: '6px',
            padding: '10px',
            borderRadius: '999px',
            border: 'none',
            background: 'var(--button-active)',
            color: 'var(--button-active-text)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
