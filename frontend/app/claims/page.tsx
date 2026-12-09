"use client";
import { useEffect, useState } from "react";
import { getClaims, money, type Claim } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";
import { Loading, ErrorBox, Empty, PageTitle } from "@/components/States";

export default function ClaimsPage() {
  const [claims, setClaims] = useState<Claim[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => { getClaims().then((d) => setClaims(d.claims)).catch((e) => setError(e.message)); }, []);

  if (error) return <ErrorBox message={error} />;
  if (!claims) return <Loading />;

  return (
    <>
      <PageTitle title="Claims" subtitle="All submitted claims and their current status" />
      <div className="overflow-x-auto rounded-xl border bg-white">
        {claims.length === 0 ? <Empty text="No claims found." /> : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr><th className="p-3">Claim ID</th><th className="p-3">Policy ID</th><th className="p-3">Policyholder</th><th className="p-3">Amount</th><th className="p-3">Reason</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {claims.map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="p-3 font-medium">{c.id}</td><td className="p-3">{c.policyId}</td><td className="p-3">{c.holderName}</td>
                  <td className="p-3">{money(c.amount)}</td><td className="p-3">{c.reason}</td><td className="p-3"><StatusBadge status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
