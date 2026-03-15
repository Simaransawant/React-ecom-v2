export default function PaymentMethod({ data, onChange }) {
  return <label className="flex items-center gap-2"><input type="radio" checked={data.paymentMethod === 'COD'} onChange={() => onChange('paymentMethod', 'COD')} /> Cash on Delivery</label>;
}
