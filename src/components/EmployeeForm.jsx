import React, { useState, useEffect } from 'react';
import { X, User, Mail, Briefcase, Building2, DollarSign, Phone, Calendar, Activity } from 'lucide-react';

const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Legal', 'Product'];
const STATUSES = ['Active', 'Inactive', 'On Leave'];

const INITIAL = {
  name: '', email: '', role: '', department: '', salary: '',
  status: 'Active', phone: '', startDate: '',
};

const validate = (form) => {
  const errs = {};
  if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
  if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Valid email required';
  if (!form.role.trim()) errs.role = 'Role is required';
  if (!form.department) errs.department = 'Department is required';
  if (!form.salary || isNaN(form.salary) || Number(form.salary) < 0) errs.salary = 'Valid salary required';
  if (!form.startDate) errs.startDate = 'Start date is required';
  if (form.phone && !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(form.phone)) {
    errs.phone = 'Valid phone number required';
  }
  return errs;
};

const EmployeeForm = ({ employee, onSave, onClose }) => {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || '',
        email: employee.email || '',
        role: employee.role || '',
        department: employee.department || '',
        salary: employee.salary || '',
        status: employee.status || 'Active',
        phone: employee.phone || '',
        startDate: employee.startDate ? employee.startDate.slice(0, 10) : '',
      });
    } else {
      setForm(INITIAL);
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    const ok = await onSave({ ...form, salary: Number(form.salary) });
    setSaving(false);
    if (ok) onClose();
  };

  const Field = ({ icon: Icon, name, label, type = 'text', children }) => (
    <div className="form-field">
      <label className="form-label">
        <Icon size={14} />
        {label}
      </label>
      {children || (
        <input
          className={`form-input ${errors[name] ? 'error' : ''}`}
          type={type}
          name={name}
          value={form[name]}
          onChange={handleChange}
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      )}
      {errors[name] && <span className="form-error">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-grid">
            <Field icon={User} name="name" label="Full Name" />
            <Field icon={Mail} name="email" label="Email" type="email" />
            <Field icon={Briefcase} name="role" label="Role / Position" />
            <Field icon={Phone} name="phone" label="Phone" type="tel" />
            <Field icon={Building2} name="department" label="Department">
              <select
                className={`form-input ${errors.department ? 'error' : ''}`}
                name="department"
                value={form.department}
                onChange={handleChange}
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </Field>
            <Field icon={Activity} name="status" label="Status">
              <select className="form-input" name="status" value={form.status} onChange={handleChange}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field icon={DollarSign} name="salary" label="Annual Salary ($)" type="number" />
            <Field icon={Calendar} name="startDate" label="Start Date" type="date" />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : employee ? 'Update Employee' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
