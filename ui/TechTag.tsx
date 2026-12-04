import { clsx } from 'clsx';

interface TechTagProps {
  name: string;
  /**
   * Render the name exactly as written instead of title-casing it.
   * Needed for stack entries whose casing is part of the name — pgvector, nginx.
   */
  exact?: boolean;
}

export default function TechTag(props: TechTagProps) {
  return (
    <span
      className={clsx(
        'text-accent-soft rounded-inset bg-accent-deep/20 border-accent-edge/30 border px-2.5 py-1 text-xs',
        { capitalize: !props.exact },
      )}
    >
      {props.name}
    </span>
  );
}
