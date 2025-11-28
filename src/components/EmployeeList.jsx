import { useState } from "react";

function EmployeeList({ employees, statusFilter, onCycleStatus, onAddEmployee }) {
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newRole.trim()) return;

    onAddEmployee(newName.trim(), newRole.trim());
    setNewName("");
    setNewRole("");
  };

  return (
    <div
      style={{
        background: "var(--card-bg)",
        padding: "16px",
        borderRadius: "12px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
        border: "1px solid var(--card-border)",
        maxHeight: "70vh",
        overflowY: "auto",
      }}
    >
      <h2 style={{ marginBottom: "12px", fontSize: "18px" }}>
        Employees & Tasks
      </h2>

      {/* Add Employee Form INSIDE EmployeeList */}
      <div
        style={{
          marginBottom: "16px",
          padding: "10px 12px",
          borderRadius: "10px",
          border: "1px dashed var(--card-border)",
          backgroundColor: "rgba(148, 163, 184, 0.06)",
        }}
      >
        <h3
          style={{
            margin: 0,
            marginBottom: "8px",
            fontSize: "14px",
            color: "var(--muted-text)",
          }}
        >
          Add New Employee
        </h3>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "8px" }}
        >
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Full name"
            style={{
              padding: "6px 8px",
              borderRadius: "8px",
              border: "1px solid var(--card-border)",
              background: "var(--card-bg)",
              color: "var(--text-color)",
              fontSize: "13px",
            }}
          />
          <input
            type="text"
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            placeholder="Role / Position"
            style={{
              padding: "6px 8px",
              borderRadius: "8px",
              border: "1px solid var(--card-border)",
              background: "var(--card-bg)",
              color: "var(--text-color)",
              fontSize: "13px",
            }}
          />
          <button
            type="submit"
            style={{
              alignSelf: "flex-start",
              marginTop: "4px",
              padding: "6px 12px",
              borderRadius: "999px",
              border: "none",
              background: "var(--button-active)",
              color: "var(--button-active-text)",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            + Add Employee
          </button>
        </form>
      </div>

      {/* Existing employee + task list */}
      {employees.map((emp) => {
        const filteredTasks =
          statusFilter === "All"
            ? emp.tasks
            : emp.tasks.filter((t) => t.status === statusFilter);

        return (
          <div
            key={emp.id}
            style={{
              marginBottom: "16px",
              paddingBottom: "12px",
              borderBottom: "1px solid var(--card-border)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ margin: 0, fontSize: "16px" }}>{emp.name}</h3>
                <p
                  style={{
                    margin: 0,
                    color: "var(--muted-text)",
                    fontSize: "13px",
                  }}
                >
                  {emp.role}
                </p>
              </div>
              <span
                style={{
                  fontSize: "13px",
                  color: "var(--muted-text)",
                }}
              >
                Tasks: {filteredTasks.length}
              </span>
            </div>

            {filteredTasks.length === 0 ? (
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--muted-text-soft)",
                  marginTop: "8px",
                }}
              >
                No tasks for this status.
              </p>
            ) : (
              <ul style={{ marginTop: "8px", paddingLeft: "18px" }}>
                {filteredTasks.map((task) => (
                  <li key={task.id} style={{ marginBottom: "4px" }}>
                    <span style={{ fontWeight: 500 }}>{task.title}</span>
                    <span
                      onClick={() => onCycleStatus(emp.id, task.id)}
                      title="Click to change status"
                      style={{
                        fontSize: "11px",
                        padding: "2px 8px",
                        borderRadius: "999px",
                        border: "1px solid var(--card-border)",
                        marginLeft: "6px",
                        cursor: "pointer",
                        userSelect: "none",
                        backgroundColor: "var(--button-bg)",
                        color: "var(--button-text)",
                      }}
                    >
                      {task.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default EmployeeList;
