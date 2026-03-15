export default function Toast({ message, type = 'info' }) {
  const colors = {
    info: 'bg-slate-800',
    success: 'bg-green-600',
    error: 'bg-red-600'
  };
  return <div className={`rounded-md px-4 py-2 text-sm text-white ${colors[type]}`}>{message}</div>;
}
