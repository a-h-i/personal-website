'use client';
import type { PostHog } from 'posthog-js';
import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import ConsentBanner from '@/lib/analytics/ConsentBanner';

export type Consent = {
  analytics: boolean;
  ts: number;
};

const LS_KEY = 'consent.v1';

// Consent lives in localStorage, which is an external store React has to
// subscribe to rather than copy into state from an effect — pushing it in with
// setState on mount triggers a cascading render.
const listeners = new Set<() => void>();

// useSyncExternalStore compares snapshots by identity, so the parsed object has
// to be cached; parsing on every call would return a new object each time and
// loop forever.
let cache: { raw: string | null; value: Consent | null } = {
  raw: null,
  value: null,
};

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  // Also pick up consent changes made in another tab.
  window.addEventListener('storage', onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener('storage', onStoreChange);
  };
}

function getSnapshot(): Consent | null {
  const raw = localStorage.getItem(LS_KEY);
  if (raw !== cache.raw) {
    cache = { raw, value: raw ? JSON.parse(raw) : null };
  }
  return cache.value;
}

// undefined means "not known yet", which is distinct from null ("no consent
// stored"). Returning it for the server and hydration renders keeps the banner
// out of the prerendered HTML; React re-renders with the real snapshot once
// hydration finishes.
function getServerSnapshot(): Consent | null | undefined {
  return undefined;
}

function writeConsent(consent: Consent) {
  const raw = JSON.stringify(consent);
  localStorage.setItem(LS_KEY, raw);
  listeners.forEach((listener) => listener());
}

// The library names everything it stores after the project key.
function isAnalyticsKey(key: string) {
  return key.includes(process.env.NEXT_PUBLIC_POSTHOG_KEY!);
}

// Removes what the analytics library stored while analytics was accepted.
function clearAnalyticsStorage() {
  for (const storage of [localStorage, sessionStorage]) {
    Object.keys(storage)
      .filter(isAnalyticsKey)
      .forEach((key) => storage.removeItem(key));
  }
  const labels = window.location.hostname.split('.');
  const domains = labels.map((_, index) => labels.slice(index).join('.'));
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (!isAnalyticsKey(name)) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
    }
  }
}

export default function ConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [dismissed, setDismissed] = useState(false);
  const started = useRef(false);
  const analytics = useRef<PostHog | null>(null);

  // Open only once consent is known to be absent, so the banner never renders
  // on the server or during hydration.
  const bannerOpen = consent === null && !dismissed;

  useEffect(() => {
    if (consent === undefined) return;

    if (consent?.analytics) {
      if (!started.current) {
        started.current = true;
        // Fetched only once analytics is accepted, so it is not in any page's first load.
        void import('posthog-js').then(({ default: posthog }) => {
          posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
            api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST!,
            autocapture: true,
            capture_pageview: true,
            capture_pageleave: true,
            disable_session_recording: true,
            persistence: 'localStorage+cookie',
          });
          analytics.current = posthog;
        });
      }
      return;
    }

    if (started.current) {
      // The library cannot be shut down in place, so stop it and start the page clean.
      analytics.current?.opt_out_capturing();
      window.location.reload();
      return;
    }
    clearAnalyticsStorage();
  }, [consent]);

  return (
    <>
      {children}
      <ConsentBanner
        open={bannerOpen}
        onClose={() => setDismissed(true)}
        onSave={(c) => {
          writeConsent({ ...c, ts: Date.now() });
          setDismissed(true);
        }}
      />
    </>
  );
}
