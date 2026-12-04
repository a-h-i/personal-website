import type { MDXComponents } from 'mdx/types';
import Figure from '@/ui/writing/Figure';

const components: MDXComponents = {
  Figure,
  table: (props) => (
    <div
      className='overflow-x-auto'
      tabIndex={0}
      role='region'
      aria-label='Table'
    >
      <table {...props} />
    </div>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
