"use client";
import { useEffect, useState } from "react";
import { getPolicies, money, shortDate, type Policy } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";
import { Loading, ErrorBox, Empty, PageTitle } from "@/components/States";

export default function MyPoliciesPage() {
  const [policies, setPolicies] = useState<Policy[] | null>(null);
  const [selected, setSelected] = useState<Policy | null>(null);
  const [error, setError] = useState("");

  useEffect(() => { getPolicies().then((d) => setPolicies(d.policies)).catch((e) => setError(e.message)); }, []);

  if (error) return <ErrorBox message={error} />;
  if (!policies) return <Loading />;

  return (
    <>
      <PageTitle title="My Policies" subtitle="All issued policies. Select a row to see details." />
      <div className="overflow-x-auto rounded-xl border bg-white">
        {policies.length === 0 ? <Empty text="No policies issued yet." /> : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr><th className="p-3">Policy ID</th><th className="p-3">Policyholder</th><th className="p-3">Type</th><th className="p-3">Coverage</th><th className="p-3">Premium</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {policies.map((p) => (
                <tr key={p.id} onClick={() => setSelected(p)} className="cursor-pointer border-t hover:bg-blue-50">
                  <td className="p-3 font-medium">{p.id}</td><td className="p-3">{p.holderName}</td><td className="p-3">{p.type}</td>
                  <td className="p-3">{money(p.coverage)}</td><td className="p-3">{money(p.premium)}/yr</td><td className="p-3"><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selected && (
        <div className="mt-6 rounded-xl border bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Policy {selected.id}</h2>
            <button onClick={() => setSelected(null)} className="text-sm text-blue-700 hover:underline">Close</button>
          </div>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div><dt className="text-slate-500">Policyholder</dt><dd className="font-medium">{selected.holderName}</dd></div>
            <div><dt className="text-slate-500">Email</dt><dd className="font-medium">{selected.email}</dd></div>
            <div><dt className="text-slate-500">Insurance type</dt><dd className="font-medium">{selected.type}</dd></div>
            <div><dt className="text-slate-500">Start date</dt><dd className="font-medium">{shortDate(selected.startDate)}</dd></div>
            <div><dt className="text-slate-500">Coverage</dt><dd className="font-medium">{money(selected.coverage)}</dd></div>
            <div><dt className="text-slate-500">Annual premium</dt><dd className="font-medium">{money(selected.premium)}</dd></div>
          </dl>
        </div>
      )}
    </>
  );
}
