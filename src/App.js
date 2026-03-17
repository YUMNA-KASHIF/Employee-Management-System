import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Toaster } from 'react-hot-toast';
import { Plus, Users } from 'lucide-react';
import { useEmployees } from './hooks/useEmployees';
import StatsCards from './components/StatsCards';
import EmployeeTable from './components/EmployeeTable';
import EmployeeForm from './components/EmployeeForm';
import FilterBar from './components/FilterBar';
import Pagination from './components/Pagination';
import './App.css';

export default function App() {
  const { employees, stats, loading, pagination, fetchEmployees, fetchStats, addEmployee, editEmployee, removeEmployee } = useEmployees();

  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortField, setSortField] = useState('createdAt');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const debounceRef = useRef(null);

  const load = useCallback((overrides = {}) => {
    const params = {
      search, department, status,
      sort: `${sortDir === 'desc' ? '-' : ''}${sortField}`,
      page, limit: 10,
      ...overrides,
    };
    fetchEmployees(params);
  }, [search, department, status, sortField, sortDir, page, fetchEmployees]);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => load(), 400);
    return () => clearTimeout(debounceRef.current);
  }, [load]);

  const handleSort = (field) => {
    const dir = sortField === field && sortDir === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortDir(dir);
    setPage(1);
  };

  const handleSave = async (data) => {
    const ok = editingEmployee
      ? await editEmployee(editingEmployee._id, data)
      : await addEmployee(data);
    if (ok) { load(); fetchStats(); }
    return ok;
  };

  const handleDelete = async (id) => {
    const ok = await removeEmployee(id);
    if (ok) { load(); fetchStats(); }
  };

  const handleEdit = (emp) => { setEditingEmployee(emp); setShowForm(true); };
  const handleCloseForm = () => { setShowForm(false); setEditingEmployee(null); };

  const handleReset = () => {
    setSearch(''); setDepartment('All'); setStatus('All'); setPage(1);
  };

  return (
    <div className="app">
      <Toaster position="top-right" toastOptions={{ duration: 3500 }} />

      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <div className="brand-icon"><Users size={22} /></div>
            <div>
              <h1>WorkForce</h1>
              <p>Employee Management System</p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={18} />
            Add Employee
          </button>
        </div>
      </header>

      <main className="app-main">
        <StatsCards stats={stats} />

        <div className="table-section">
          <div className="section-header">
            <h2>
              All Employees
              {pagination.total > 0 && <span className="count-badge">{pagination.total}</span>}
            </h2>
          </div>

          <FilterBar
            search={search}
            department={department}
            status={status}
            onSearch={(v) => { setSearch(v); setPage(1); }}
            onDeptChange={(v) => { setDepartment(v); setPage(1); }}
            onStatusChange={(v) => { setStatus(v); setPage(1); }}
            onReset={handleReset}
          />

          <EmployeeTable
            employees={employees}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onSort={handleSort}
            sortField={sortField}
            sortDir={sortDir}
          />

          <Pagination pagination={{ ...pagination, limit: 10 }} onPageChange={setPage} />
        </div>
      </main>

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}
