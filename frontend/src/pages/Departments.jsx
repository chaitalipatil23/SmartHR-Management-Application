
import { useEffect, useState } from "react";
import {
  Plus,
  Building2,
  Pencil,
  Trash2,
  RefreshCw
} from "lucide-react";

import {
  getAllDepartments,
  addDepartment,
  updateDepartment,
  deleteDepartment
} from "../services/departmentService";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllDepartments();
      setDepartments(data || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load departments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleAdd = () => {
    setEditingId(null);
    setFormData({ name: "", description: "" });
    setShowForm(true);
  };

  const handleEdit = (department) => {
    setEditingId(department.id);
    setFormData({
      name: department.name || "",
      description: department.description || ""
    });
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter department name.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim()
      };

      if (editingId) {
        await updateDepartment(editingId, payload);
        alert("Department updated successfully!");
      } else {
        await addDepartment(payload);
        alert("Department added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setFormData({ name: "", description: "" });

      await fetchDepartments();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
        "Unable to save department. Check whether the name already exists."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this department?")) {
      return;
    }

    try {
      await deleteDepartment(id);
      alert("Department deleted successfully!");
      await fetchDepartments();
    } catch (err) {
      console.error(err);
      alert("Unable to delete department. It may be assigned to employees.");
    }
  };

  return (
    <>
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <h1>Department Management</h1>
          <p>Create and manage company departments.</p>
        </div>

        <button className="add-btn" onClick={handleAdd}>
          <Plus size={17} />
          Add Department
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Building2 size={21} />
          </div>
          <p>Total Departments</p>
          <h2>{departments.length}</h2>
        </div>
      </div>

      {/* Department Table */}
      <div className="table-card">
        <div className="table-heading">
          <div>
            <h2>All Departments</h2>
            <p>{departments.length} departments registered</p>
          </div>

          <button
            className="view-btn"
            onClick={fetchDepartments}
            disabled={loading}
          >
            <RefreshCw size={15} />
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Department Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4">Loading departments...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="4">{error}</td>
                </tr>
              ) : departments.length === 0 ? (
                <tr>
                  <td colSpan="4">
                    No departments found. Add your first department!
                  </td>
                </tr>
              ) : (
                departments.map(department => (
                  <tr key={department.id}>
                    <td>{department.id}</td>

                    <td>
                      <div className="department-name">
                        <div className="department-table-icon">
                          <Building2 size={17} />
                        </div>
                        <strong>{department.name}</strong>
                      </div>
                    </td>

                    <td>{department.description || "—"}</td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="view-btn"
                          onClick={() => handleEdit(department)}
                        >
                          <Pencil size={14} />
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(department.id)}
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="employee-modal">
          <div className="employee-form">
            <h2>
              {editingId ? "Edit Department" : "Add New Department"}
            </h2>

            <form onSubmit={handleSubmit}>
              <label>Department Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter department name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Enter department description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
              />

              <div className="form-buttons">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Department"
                      : "Save Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Departments;
