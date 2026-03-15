const steps = ['Cart', 'Shipping', 'Billing', 'Coupon', 'Payment', 'Review', 'Confirmation'];

export default function CheckoutSteps({ current }) {
  return <div className="mb-6 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4 lg:grid-cols-7">{steps.map((s, i) => <div key={s} className={`rounded-md p-2 text-center ${current === i + 1 ? 'bg-primary text-white' : 'bg-slate-100'}`}>{i + 1}. {s}</div>)}</div>;
}
