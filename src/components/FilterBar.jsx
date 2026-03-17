import React from 'react';
import { Search, Filter, X } from 'lucide-react';

const DEPARTMENTS = ['All', 'Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Legal', 'Product'];
const STATUSES = ['All', 'Active', 'Inactive', 'On Leave'];

const FilterBar = ({ search, department, status, onSearch, onDeptChange, onStatusChange, onReset }) => {
  const hasFilters = search || department !== 'All' || status !== 'All';

  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <Search size={16} className="search-icon" />
        <input
          className="search-input"
          type="text"
          placeholder="Search by name, email, or role…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        {search && (
          <button className="search-clear" onClick={() => onSearch('')}>
            <X size={14} />
          </button>
        )}
      </div>

      <div className="filter-selects">
        <div className="select-wrap">
          <Filter size={14} />
          <select value={department} onChange={(e) => onDeptChange(e.target.value)}>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>)}
          </select>
        </div>
        <div className="select-wrap">
          <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>
        {hasFilters && (
          <button className="btn btn-ghost btn-sm" onClick={onReset}>
            <X size={14} /> Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
