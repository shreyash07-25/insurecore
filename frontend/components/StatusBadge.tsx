const styles: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Approved: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Expired: "bg-slate-200 text-slate-600",
  Rejected: "bg-red-100 text-red-700",
};

export default function StatusBadge({ status }: { status: string }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] || "bg-slate-100 text-slate-600"}`}>{status}</span>;
}
