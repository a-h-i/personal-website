const CAL_PROFILE = 'https://cal.com/ahmed-ismail-nybs7e';

export type Call = 'scoping' | 'intro' | 'urgent';

const EVENT_SLUGS: Record<Call, string> = {
  scoping: 'scoping-call',
  intro: 'intro-call',
  urgent: 'urgent-call',
};

/** The cal.com booking page for one kind of call, with its notes field filled in. */
export function bookingUrl(call: Call, notes?: string): string {
  const page = `${CAL_PROFILE}/${EVENT_SLUGS[call]}`;
  return notes ? `${page}?${new URLSearchParams({ notes })}` : page;
}
