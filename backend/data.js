// Synthetic sample data only. Stored in memory; resets when the server restarts.
const products = {
  Health:  { name: "Health Shield",  coverage: 500000,  premium: 1200 },
  Life:    { name: "Life Secure",    coverage: 1000000, premium: 900 },
  Vehicle: { name: "Auto Guard",     coverage: 300000,  premium: 650 },
  Home:    { name: "Home Haven",     coverage: 800000,  premium: 780 },
};

const policies = [
  { id: "POL-1001", holderName: "Aarav Sharma",  email: "aarav@example.com",  type: "Health",  coverage: 500000,  premium: 1200, status: "Active",  startDate: "2026-02-10", createdAt: "2026-02-10T09:00:00Z" },
  { id: "POL-1002", holderName: "Meera Iyer",    email: "meera@example.com",  type: "Life",    coverage: 1000000, premium: 900,  status: "Active",  startDate: "2026-03-05", createdAt: "2026-03-05T11:30:00Z" },
  { id: "POL-1003", holderName: "Rohan Das",     email: "rohan@example.com",  type: "Vehicle", coverage: 300000,  premium: 650,  status: "Expired", startDate: "2024-11-01", createdAt: "2024-11-01T08:15:00Z" },
  { id: "POL-1004", holderName: "Priya Nair",    email: "priya@example.com",  type: "Home",    coverage: 800000,  premium: 780,  status: "Active",  startDate: "2026-06-18", createdAt: "2026-06-18T14:45:00Z" },
  { id: "POL-1005", holderName: "Kabir Singh",   email: "kabir@example.com",  type: "Health",  coverage: 500000,  premium: 1200, status: "Expired", startDate: "2024-09-12", createdAt: "2024-09-12T10:00:00Z" },
];

const claims = [
  { id: "CLM-2001", policyId: "POL-1001", holderName: "Aarav Sharma", amount: 18500,  reason: "Hospital admission for surgery", status: "Approved", filedAt: "2026-08-02T10:00:00Z" },
  { id: "CLM-2002", policyId: "POL-1003", holderName: "Rohan Das",    amount: 42000,  reason: "Collision damage to vehicle",    status: "Pending",  filedAt: "2026-11-20T09:30:00Z" },
  { id: "CLM-2003", policyId: "POL-1004", holderName: "Priya Nair",   amount: 65000,  reason: "Water damage from pipe burst",   status: "Pending",  filedAt: "2026-11-28T16:10:00Z" },
  { id: "CLM-2004", policyId: "POL-1002", holderName: "Meera Iyer",   amount: 120000, reason: "Critical illness benefit",       status: "Rejected", filedAt: "2026-10-05T12:00:00Z" },
  { id: "CLM-2005", policyId: "POL-1005", holderName: "Kabir Singh",  amount: 9000,   reason: "Outpatient treatment",           status: "Approved", filedAt: "2025-01-15T08:45:00Z" },
];

module.exports = { products, policies, claims };
