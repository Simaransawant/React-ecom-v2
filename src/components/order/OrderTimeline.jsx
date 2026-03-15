const statuses = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrderTimeline({ status }) {
  const activeIndex = statuses.indexOf(status);
  return (
    <ol className="space-y-2">
      {statuses.map((item, index) => (
        <li key={item} className={`rounded-md border p-2 text-sm ${index <= activeIndex ? 'border-primary bg-secondary' : ''}`}>
          {item}
        </li>
      ))}
    </ol>
  );
}
