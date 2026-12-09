export function Loading() {
  return <p className="py-10 text-center text-slate-500">Loading...</p>;
}
export function ErrorBox({ message }: { message: string }) {
  return <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{message}</div>;
}
export function Empty({ text }: { text: string }) {
  return <p className="py-10 text-center text-slate-500">{text}</p>;
}
export function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}
