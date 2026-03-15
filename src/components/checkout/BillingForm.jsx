export default function BillingForm({ data, onChange }) {
  return <div className="grid gap-3"><input placeholder="Email" value={data.email || ''} onChange={(e) => onChange('email', e.target.value)} /><input placeholder="Billing Address" value={data.billingAddress || ''} onChange={(e) => onChange('billingAddress', e.target.value)} /></div>;
}
