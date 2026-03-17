const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/employee_management';

const employees = [
  { name: 'Aisha Rahman', email: 'aisha.rahman@workforce.io', role: 'Senior Engineer', department: 'Engineering', salary: 125000, status: 'Active', phone: '555-101-2030', startDate: new Date('2021-03-15') },
  { name: 'Marcus Webb', email: 'marcus.webb@workforce.io', role: 'Product Designer', department: 'Design', salary: 98000, status: 'Active', phone: '555-201-3040', startDate: new Date('2020-07-01') },
  { name: 'Sofia Delgado', email: 'sofia.delgado@workforce.io', role: 'Marketing Manager', department: 'Marketing', salary: 87000, status: 'Active', phone: '555-301-4050', startDate: new Date('2019-11-10') },
  { name: 'James Okafor', email: 'james.okafor@workforce.io', role: 'Sales Representative', department: 'Sales', salary: 72000, status: 'Active', phone: '555-401-5060', startDate: new Date('2022-01-20') },
  { name: 'Priya Nair', email: 'priya.nair@workforce.io', role: 'HR Business Partner', department: 'HR', salary: 81000, status: 'Active', phone: '555-501-6070', startDate: new Date('2020-04-05') },
  { name: 'Leo Fernandez', email: 'leo.fernandez@workforce.io', role: 'Financial Analyst', department: 'Finance', salary: 95000, status: 'On Leave', phone: '555-601-7080', startDate: new Date('2018-09-15') },
  { name: 'Hannah Schmidt', email: 'hannah.schmidt@workforce.io', role: 'Backend Engineer', department: 'Engineering', salary: 118000, status: 'Active', phone: '555-701-8090', startDate: new Date('2021-06-01') },
  { name: 'Kwame Asante', email: 'kwame.asante@workforce.io', role: 'Operations Lead', department: 'Operations', salary: 89000, status: 'Active', phone: '555-801-9010', startDate: new Date('2019-02-28') },
  { name: 'Mei Lin', email: 'mei.lin@workforce.io', role: 'Product Manager', department: 'Product', salary: 115000, status: 'Active', phone: '555-901-0120', startDate: new Date('2020-10-12') },
  { name: 'David Osei', email: 'david.osei@workforce.io', role: 'Legal Counsel', department: 'Legal', salary: 132000, status: 'Active', phone: '555-102-1030', startDate: new Date('2017-05-22') },
  { name: 'Nina Johansson', email: 'nina.johansson@workforce.io', role: 'UX Researcher', department: 'Design', salary: 92000, status: 'Active', phone: '555-202-2040', startDate: new Date('2022-03-14') },
  { name: 'Tariq Hassan', email: 'tariq.hassan@workforce.io', role: 'DevOps Engineer', department: 'Engineering', salary: 122000, status: 'Inactive', phone: '555-302-3050', startDate: new Date('2019-08-19') },
  { name: 'Elena Vasquez', email: 'elena.vasquez@workforce.io', role: 'Sales Manager', department: 'Sales', salary: 105000, status: 'Active', phone: '555-402-4060', startDate: new Date('2018-12-03') },
  { name: 'Chris Nakamura', email: 'chris.nakamura@workforce.io', role: 'Data Scientist', department: 'Engineering', salary: 130000, status: 'Active', phone: '555-502-5070', startDate: new Date('2021-09-27') },
  { name: 'Fatima Al-Rashid', email: 'fatima.alrashid@workforce.io', role: 'Brand Strategist', department: 'Marketing', salary: 78000, status: 'On Leave', phone: '555-602-6080', startDate: new Date('2020-01-15') },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Load model after connection
    const Employee = require('../models/Employee');

    await Employee.deleteMany({});
    console.log('🗑️  Cleared existing employees');

    await Employee.insertMany(employees);
    console.log(`🌱 Seeded ${employees.length} employees`);

    await mongoose.disconnect();
    console.log('✅ Done!');
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
