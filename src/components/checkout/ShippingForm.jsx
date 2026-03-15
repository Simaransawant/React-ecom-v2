export default function ShippingForm({ data, onChange }) {
  return <div className="grid gap-3"><input placeholder="Full Name" value={data.customerName || ''} onChange={(e) => onChange('customerName', e.target.value)} /><input placeholder="Address" value={data.shippingAddress || ''} onChange={(e) => onChange('shippingAddress', e.target.value)} /><input placeholder="Phone" value={data.phone || ''} onChange={(e) => onChange('phone', e.target.value)} /></div>;
}
