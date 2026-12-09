"use client";
import { useEffect, useState, type FormEvent } from "react";
import { getPolicies, createPolicy, money, type Policy, type Product } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";
import { Loading, ErrorBox, Empty, PageTitle } from "@/components/States";

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[] | null>(null);
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getPolicies().then((d) => { setPolicies(d.policies); setProducts(d.products); }).catch((e) => setError(e.message));
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(""); setSuccess("");
    if (!name.trim() || !email.trim() || !type) { setFormError("Please fill in all fields."); return; }
    setSubmitting(true);
    try {
      const created = await createPolicy({ holderName: name, email, type });
      setPolicies((prev) => [created, ...(prev || [])]);
      setSuccess(`Policy ${created.id} created for ${created.holderName}.`);
      setName(""); setEmail(""); setType("");
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  if (error) return <ErrorBox message={error} />;
  if (!policies) return <Loading />;

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none";

  return (
    <>
      <PageTitle title="Policies" subtitle="Browse insurance products and apply for a policy" />

      <h2 className="mb-3 text-lg font-semibold">Available Products</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Object.entries(products).map(([key, p]) => (
          <div key={key} className="rounded-xl border bg-white p-5">
            <p className="text-xs font-medium uppercase text-blue-700">{key} Insurance</p>
            <p className="mt-1 text-lg font-semibold">{p.name}</p>
            <p className="mt-3 text-sm text-slate-500">Coverage</p><p className="font-medium">{money(p.coverage)}</p>
            <p className="mt-2 text-sm text-slate-500">Premium</p><p className="font-medium">{money(p.premium)} / year</p>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Apply for a Policy</h2>
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl border bg-white p-5 md:grid-cols-4">
        <input className={input} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className={input} type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <select className={input} value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Select insurance product</option>
          {Object.entries(products).map(([key, p]) => <option key={key} value={key}>{key} - {p.name}</option>)}
        </select>
        <button disabled={submitting} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60">
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
        {formError && <p className="text-sm text-red-600 md:col-span-4">{formError}</p>}
        {success && <p className="text-sm text-green-700 md:col-span-4">{success}</p>}
      </form>

      <h2 className="mb-3 mt-8 text-lg font-semibold">All Policies</h2>
      <div className="overflow-x-auto rounded-xl border bg-white">
        {policies.length === 0 ? <Empty text="No policies yet. Submit an application above." /> : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr><th className="p-3">Policy ID</th><th className="p-3">Policyholder</th><th className="p-3">Type</th><th className="p-3">Coverage</th><th className="p-3">Premium</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {policies.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-3 font-medium">{p.id}</td><td className="p-3">{p.holderName}</td><td className="p-3">{p.type}</td>
                  <td className="p-3">{money(p.coverage)}</td><td className="p-3">{money(p.premium)}</td><td className="p-3"><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
