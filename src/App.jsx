import { useMemo, useState, useEffect } from 'react';
import { mockEmployees } from './data/mockData';
import DashboardSummary from './components/DashboardSummary';
import FilterBar from './components/FilterBar';
import EmployeeList from './components/EmployeeList';
import TaskForm from './components/TaskForm';
import Login from './components/Login';

const STATUSES = ['Pending', 'In Progress', 'Completed'];

function App() {
  const [employees, setEmployees] = useState(mockEmployees);
  const [statusFilter, setStatusFilter] = useState('All');
  const [theme, setTheme] = useState('light');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState('');

  // Apply theme to body class
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  // Flatten all tasks with employee info for stats & filtering
  const allTasks = useMemo(() => {
    const tasks = [];
    employees.forEach((emp) => {
      emp.tasks.forEach((task) => {
        tasks.push({
          ...task,
          employeeId: emp.id,
          employeeName: emp.name,
        });
      });
    });
    return tasks;
  }, [employees]);

  const filteredTasks = useMemo(() => {
    if (statusFilter === 'All') return allTasks;
    return allTasks.filter((t) => t.status === statusFilter);
  }, [allTasks, statusFilter]);

  // Dashboard stats
  const totalTasks = allTasks.length;
  const completedCount = allTasks.filter(
    (t) => t.status === 'Completed'
  ).length;
  const pendingCount = allTasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = allTasks.filter(
    (t) => t.status === 'In Progress'
  ).length;
  const completedPercent =
    totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  const handleAddTask = (employeeId, title, status) => {
    if (!title.trim()) return;

    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== employeeId) return emp;

        const newTask = {
          id: Date.now(), // simple unique id
          title,
          status,
        };

        return {
          ...emp,
          tasks: [...emp.tasks, newTask],
        };
      })
    );
  };

  // Click status badge to cycle: Pending -> In Progress -> Completed -> Pending
  const handleCycleTaskStatus = (employeeId, taskId) => {
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== employeeId) return emp;

        return {
          ...emp,
          tasks: emp.tasks.map((task) => {
            if (task.id !== taskId) return task;

            const currentIndex = STATUSES.indexOf(task.status);
            const nextStatus = STATUSES[(currentIndex + 1) % STATUSES.length];
            return { ...task, status: nextStatus };
          }),
        };
      })
    );
  };

  // Add a new employee (no tasks initially)
  const handleAddEmployee = (name, role) => {
    setEmployees((prev) => [
      ...prev,
      {
        id: Date.now(), // unique ID
        name,
        role,
        tasks: [],
      },
    ]);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleLoginSuccess = (email) => {
    setCurrentUserEmail(email);
    setIsAuthenticated(true);
  };

  // If not logged in, show login screen
  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          padding: '24px 16px',
          fontFamily: 'system-ui, sans-serif',
          background: 'var(--bg-color)',
          color: 'var(--text-color)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div style={{ width: '100%', maxWidth: '420px' }}>
          <div
            style={{
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: '24px',
                  marginBottom: '4px',
                  fontWeight: 700,
                }}
              >
                Employee Task Tracker
              </h1>
              <p style={{ color: 'var(--muted-text)', fontSize: '13px' }}>
                Please log in to continue.
              </p>
            </div>
            <button
              onClick={handleToggleTheme}
              style={{
                padding: '6px 10px',
                borderRadius: '999px',
                border: '1px solid var(--card-border)',
                background: 'var(--button-bg)',
                color: 'var(--button-text)',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>

          <Login onLoginSuccess={handleLoginSuccess} />
        </div>
      </div>
    );
  }

  // Main app after login
  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '24px 16px',
        fontFamily: 'system-ui, sans-serif',
        background: 'var(--bg-color)',
        color: 'var(--text-color)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <header
          style={{
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '32px',
                marginBottom: '4px',
                fontWeight: 700,
              }}
            >
              Employee Task Tracker
            </h1>
            <p style={{ color: 'var(--muted-text)', fontSize: '14px' }}>
              View employees, track their tasks, filter by status, and add new
              employees and tasks.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              alignItems: 'flex-end',
            }}
          >
            <button
              onClick={handleToggleTheme}
              style={{
                padding: '8px 14px',
                borderRadius: '999px',
                border: '1px solid var(--card-border)',
                background: 'var(--button-bg)',
                color: 'var(--button-text)',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
            {currentUserEmail && (
              <span
                style={{
                  fontSize: '12px',
                  color: 'var(--muted-text)',
                }}
              >
                Logged in as <strong>{currentUserEmail}</strong>
              </span>
            )}
          </div>
        </header>

        <DashboardSummary
          totalTasks={totalTasks}
          completedCount={completedCount}
          pendingCount={pendingCount}
          inProgressCount={inProgressCount}
          completedPercent={completedPercent}
        />

        <FilterBar
          statusFilter={statusFilter}
          onChangeFilter={setStatusFilter}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '20px',
            marginTop: '20px',
          }}
        >
          <EmployeeList
            employees={employees}
            statusFilter={statusFilter}
            onCycleStatus={handleCycleTaskStatus}
            onAddEmployee={handleAddEmployee}
          />

          <TaskForm employees={employees} onAddTask={handleAddTask} />
        </div>
      </div>
    </div>
  );
}

export default App;
