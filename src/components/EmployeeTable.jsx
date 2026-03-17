import React, { useState } from 'react';
import { Edit2, Trash2, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

const DEPT_COLORS = {
  Engineering: 'dept-eng', Marketing: 'dept-mkt', Sales: 'dept-sales',
  HR: 'dept-hr', Finance: 'dept-fin', Operations: 'dept-ops',
  Design: 'dept-design', Legal: 'dept-legal', Product: 'dept-product',
};

const STATUS_COLORS = { Active: 'status-active', Inactive: 'status-inactive', 'On Leave': 'status-leave' };

const SortIcon = ({ field, sortField, sortDir }) => {
  if (sortField !== field) return <ChevronsUpDown size={14} className="sort-icon muted" />;
  return sortDir === 'asc' ? <ChevronUp size={14} className="sort-icon active" /> : <ChevronDown size={14} className="sort-icon active" />;
};

const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

const EmployeeTable = ({ employees, loading, onEdit, onDelete, onSort, sortField, sortDir }) => {
  const [deleteId, setDeleteId] = useState(null);

  const fmtSalary = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const Th = ({ field, label }) => (
    <th className="th-sortable" onClick={() => onSort(field)}>
      <span>{label}</span>
      <SortIcon field={field} sortField={sortField} sortDir={sortDir} />
    </th>
  );

  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-rows">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="loading-row">
              <div className="skeleton skeleton-avatar" />
              <div className="skeleton-lines">
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line short" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!employees.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h3>No employees found</h3>
        <p>Try adjusting your search or filters, or add a new employee.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="employee-table">
        <thead>
          <tr>
            <Th field="name" label="Employee" />
            <Th field="department" label="Department" />
            <Th field="role" label="Role" />
            <Th field="salary" label="Salary" />
            <th>Status</th>
            <Th field="startDate" label="Start Date" />
            <th className="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id} className="employee-row">
              <td>
                <div className="employee-cell">
                  <div className={`avatar ${DEPT_COLORS[emp.department] || ''}`}>
                    {getInitials(emp.name)}
                  </div>
                  <div>
                    <div className="emp-name">{emp.name}</div>
                    <div className="emp-email">{emp.email}</div>
                  </div>
                </div>
              </td>
              <td>
                <span className={`dept-badge ${DEPT_COLORS[emp.department] || ''}`}>{emp.department}</span>
              </td>
              <td className="role-cell">{emp.role}</td>
              <td className="salary-cell">{fmtSalary(emp.salary)}</td>
              <td>
                <span className={`status-badge ${STATUS_COLORS[emp.status] || ''}`}>{emp.status}</span>
              </td>
              <td className="date-cell">{fmtDate(emp.startDate)}</td>
              <td>
                <div className="action-btns">
                  <button className="icon-btn edit-btn" onClick={() => onEdit(emp)} title="Edit">
                    <Edit2 size={15} />
                  </button>
                  {deleteId === emp._id ? (
                    <div className="confirm-delete">
                      <button className="btn-xs danger" onClick={() => { onDelete(emp._id); setDeleteId(null); }}>Confirm</button>
                      <button className="btn-xs" onClick={() => setDeleteId(null)}>Cancel</button>
                    </div>
                  ) : (
                    <button className="icon-btn delete-btn" onClick={() => setDeleteId(emp._id)} title="Delete">
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
