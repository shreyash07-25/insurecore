const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export type Policy = {
  id: string; holderName: string; email: string; type: string;
  coverage: number; premium: number; status: "Active" | "Expired"; startDate: string; createdAt: string;
};
export type Product = { name: string; coverage: number; premium: number };
export type Claim = {
  id: string; policyId: string; holderName: string; amount: number; reason: string;
  status: "Pending" | "Approved" | "Rejected"; filedAt: string;
};
export type Activity = { kind: string; id: string; description: string; status: string; date: string };
export type Dashboard = {
  totalPolicies: number; activePolicies: number; totalClaims: number; pendingClaims: number; recentActivity: Activity[];
};

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { cache: "no-store", ...options });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running on port 4000?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data as T;
}

export const getDashboard = () => request<Dashboard>("/api/dashboard");
export const getPolicies = () => request<{ policies: Policy[]; products: Record<string, Product> }>("/api/policies");
export const getClaims = () => request<{ claims: Claim[] }>("/api/claims");
export const createPolicy = (body: { holderName: string; email: string; type: string }) =>
  request<Policy>("/api/policies", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export const money = (n: number) => "$" + n.toLocaleString("en-US");
export const shortDate = (s: string) => new Date(s).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
