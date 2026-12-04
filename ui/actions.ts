// The site's pressable shapes: a filled or outlined rounded rectangle for an action, coloured text for a link beside one, and an underlined link inside a sentence. Edges are borders, which forced-colours mode keeps.
export const primaryAction =
  'bg-accent text-page hover:bg-accent-soft rounded-control inline-flex min-h-12 items-center gap-2.5 border border-transparent px-5 font-semibold disabled:opacity-40';
export const outlineAction =
  'text-ink border-rule hover:text-heading rounded-control inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-medium hover:border-white/30';
export const accentAction =
  'text-accent-soft bg-accent-deep/20 border-accent-edge/50 hover:text-accent-hover hover:border-accent-strong/60 rounded-control inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-medium';
export const quietAction =
  'text-accent-soft hover:text-accent-hover inline-flex min-h-12 items-center gap-2 text-sm';
export const inlineLink =
  'text-accent-soft decoration-accent/50 hover:text-accent-hover underline underline-offset-4 hover:decoration-current';
