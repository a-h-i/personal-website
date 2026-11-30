export default function PricePill({ label }: { label: string }) {
  return (
    <span className='text-accent-soft rounded-inset bg-emerald-900/20 px-2.5 py-1 text-xs whitespace-nowrap ring-1 ring-emerald-700/30'>
      {label}
    </span>
  );
}
