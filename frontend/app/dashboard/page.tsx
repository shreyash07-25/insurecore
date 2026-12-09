"use client";
import { useEffect, useState } from "react";
import { FileText, ShieldCheck, ClipboardList, Clock } from "lucide-react";
import { getDashboard, shortDate, type Dashboard } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";
import { Loading, ErrorBox, Empty, PageTitle } from "@/components/States";

export default function DashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");

  useEffect(() => { getDashboard().then(setData).catch((e) => setError(e.message)); }, []);

  if (error) return <ErrorBox message={error} />;
  if (!data) return <Loading />;

  const cards = [
    { label: "Total Policies", value: data.totalPolicies, icon: FileText, color: "text-blue-600 bg-blue-100" },
    { label: "Active Policies", value: data.activePolicies, icon: ShieldCheck, color: "text-green-600 bg-green-100" },
    { label: "Total Claims", value: data.totalClaims, icon: ClipboardList, color: "text-indigo-600 bg-indigo-100" },
    { label: "Pending Claims", value: data.pendingClaims, icon: Clock, color: "text-amber-600 bg-amber-100" },
  ];

  return (
    <>
      <PageTitle title="Dashboard" subtitle="Overview of policies and claims" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-4 rounded-xl border bg-white p-5">
            <div className={`rounded-lg p-3 ${color}`}><Icon className="h-6 w-6" /></div>
            <div><p className="text-sm text-slate-500">{label}</p><p className="text-2xl font-bold">{value}</p></div>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Recent Activity</h2>
      <div className="overflow-x-auto rounded-xl border bg-white">
        {data.recentActivity.length === 0 ? <Empty text="No recent activity." /> : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr><th className="p-3">Type</th><th className="p-3">ID</th><th className="p-3">Description</th><th className="p-3">Date</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {data.recentActivity.map((a) => (
                <tr key={a.id} className="border-t">
                  <td className="p-3">{a.kind}</td><td className="p-3 font-medium">{a.id}</td>
                  <td className="p-3">{a.description}</td><td className="p-3">{shortDate(a.date)}</td>
                  <td className="p-3"><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
