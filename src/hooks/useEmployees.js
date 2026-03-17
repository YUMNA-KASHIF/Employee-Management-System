import { useState, useCallback } from 'react';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee, getStats } from '../utils/api';
import toast from 'react-hot-toast';

export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });

  const fetchEmployees = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await getEmployees(params);
      setEmployees(data.data);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await getStats();
      setStats(data.data);
    } catch (err) {
      console.error('Failed to fetch stats');
    }
  }, []);

  const addEmployee = async (employeeData) => {
    try {
      await createEmployee(employeeData);
      toast.success('Employee added successfully!');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create employee');
      return false;
    }
  };

  const editEmployee = async (id, employeeData) => {
    try {
      await updateEmployee(id, employeeData);
      toast.success('Employee updated successfully!');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update employee');
      return false;
    }
  };

  const removeEmployee = async (id) => {
    try {
      await deleteEmployee(id);
      toast.success('Employee removed');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete employee');
      return false;
    }
  };

  return {
    employees,
    stats,
    loading,
    pagination,
    fetchEmployees,
    fetchStats,
    addEmployee,
    editEmployee,
    removeEmployee,
  };
};
