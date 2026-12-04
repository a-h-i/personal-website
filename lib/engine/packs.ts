import { resultFor, Result } from '@/lib/engine/result';
import { PRIORITIES, Priority } from '@/lib/priorities';

/** A standard bundle: one way of working on one path, before any circumstances are known. */
export interface Pack {
  id: string;
  // The finder's answers that lead to it.
  query: string;
  result: Result;
}

export interface Lane {
  path: Priority;
  packs: Pack[];
}

export function slug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Every path with its standard bundles, smallest commitment first. */
export const LANES: Lane[] = PRIORITIES.map((path) => ({
  path,
  packs: (path.followUp?.options.map((option) => option.id) ?? [undefined]).map(
    (then) => {
      const result = resultFor(path, [], then);
      return {
        id: slug(result.name),
        query: `?case=${path.id}${then ? `&then=${then}` : ''}`,
        result,
      };
    },
  ),
}));
