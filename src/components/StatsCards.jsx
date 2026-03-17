import React from 'react';
import { Users, UserCheck, DollarSign, TrendingUp } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, sub, color }) => (
  <div className="stat-card">
    <div className={`stat-icon ${color}`}>
      <Icon size={22} />
    </div>
    <div className="stat-info">
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">{value}</h3>
      {sub && <p className="stat-sub">{sub}</p>}
    </div>
  </div>
);

const StatsCards = ({ stats }) => {
  if (!stats) return null;

  const fmt = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
  const fmtCurrency = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="stats-grid">
      <StatCard
        icon={Users}
        label="Total Employees"
        value={stats.total}
        sub={`${stats.inactive} inactive`}
        color="blue"
      />
      <StatCard
        icon={UserCheck}
        label="Active"
        value={stats.active}
        sub={`${stats.onLeave} on leave`}
        color="green"
      />
      <StatCard
        icon={DollarSign}
        label="Avg. Salary"
        value={fmtCurrency(stats.avgSalary)}
        sub="per employee"
        color="amber"
      />
      <StatCard
        icon={TrendingUp}
        label="Total Payroll"
        value={fmtCurrency(stats.totalPayroll)}
        sub="monthly"
        color="purple"
      />
    </div>
  );
};

export default StatsCards;
