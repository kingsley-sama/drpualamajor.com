'use client';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** Current year, read on the client so the page stays statically prerenderable. */
export function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => '',
  );
  return <>{year}</>;
}
