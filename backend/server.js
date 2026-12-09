const express = require("express");
const cors = require("cors");
const { products, policies, claims } = require("./data");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/dashboard", (req, res) => {
  const activity = [
    ...policies.map((p) => ({ kind: "Policy", id: p.id, description: `${p.type} policy for ${p.holderName}`, status: p.status, date: p.createdAt })),
    ...claims.map((c) => ({ kind: "Claim", id: c.id, description: `${c.reason} (${c.holderName})`, status: c.status, date: c.filedAt })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  res.json({
    totalPolicies: policies.length,
    activePolicies: policies.filter((p) => p.status === "Active").length,
    totalClaims: claims.length,
    pendingClaims: claims.filter((c) => c.status === "Pending").length,
    recentActivity: activity,
  });
});

app.get("/api/policies", (req, res) => {
  res.json({ policies, products });
});

let nextId = 1006;
app.post("/api/policies", (req, res) => {
  const { holderName, email, type } = req.body || {};
  if (!holderName || !holderName.trim() || !email || !type) {
    return res.status(400).json({ error: "holderName, email and type are required." });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  const product = products[type];
  if (!product) return res.status(400).json({ error: "Unknown insurance type." });

  const now = new Date();
  const policy = {
    id: `POL-${nextId++}`,
    holderName: holderName.trim(),
    email: email.trim(),
    type,
    coverage: product.coverage,
    premium: product.premium,
    status: "Active",
    startDate: now.toISOString().slice(0, 10),
    createdAt: now.toISOString(),
  };
  policies.unshift(policy);
  res.status(201).json(policy);
});

app.get("/api/claims", (req, res) => {
  res.json({ claims });
});

// Basic error handling
app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`InsureCore API running on http://localhost:${PORT}`));
