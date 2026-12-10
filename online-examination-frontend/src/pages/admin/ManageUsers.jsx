import { useMemo, useState } from "react";
import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function ManageUsers() {
  const { users, currentUser, updateUser, deleteUser } = useApp();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const filtered = useMemo(
    () =>
      users.filter(
        (u) =>
          u.id !== currentUser?.id &&
          (role === "All" || u.role === role) &&
          `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [users, currentUser, role, search],
  );
  return (
    <div>
      <PageHeader
        title="Manage Users"
        subtitle="Admin controls for student and teacher accounts."
      />
      <div className="card border-0 shadow-sm">
        <div className="p-3 d-flex flex-wrap gap-2">
          <input
            className="form-control search-input"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="form-select role-filter"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option>All</option>
            <option>Student</option>
            <option>Teacher</option>
          </select>
        </div>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td className="fw-semibold">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span
                      className={`badge ${user.active ? "text-bg-success-subtle text-success" : "text-bg-secondary"}`}
                    >
                      {user.active ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() =>
                          updateUser(user.id, { active: !user.active })
                        }
                      >
                        {user.active ? "Disable" : "Enable"}
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() =>
                          window.confirm(`Delete ${user.name}?`) &&
                          deleteUser(user.id)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-secondary">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <small className="text-secondary d-block mt-3">
        Your own admin account is hidden from this list to prevent self-deletion
        in the demo UI.
      </small>
    </div>
  );
}
