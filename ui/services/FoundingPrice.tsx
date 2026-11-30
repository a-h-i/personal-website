import { formatEur, foundingPrice } from '@/lib/services';

export default function FoundingPrice({ listPrice }: { listPrice: number }) {
  return (
    <p className='text-accent-soft mt-1 text-sm'>
      Founding clients:{' '}
      <span className='whitespace-nowrap'>
        {formatEur(foundingPrice(listPrice))}
      </span>
    </p>
  );
}
