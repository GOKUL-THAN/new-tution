'use client';

import { createContext, useContext, type ReactNode } from 'react';

/** Text changes made in the admin portal, keyed by the original wording. */
const TextContext = createContext<Record<string, string>>({});

export function TextProvider({ overrides, children }: { overrides: Record<string, string>; children: ReactNode }) {
  return <TextContext.Provider value={overrides}>{children}</TextContext.Provider>;
}

/** Shows the admin's wording for a piece of text, or the original if unchanged. */
export function T({ children }: { children: ReactNode }) {
  const overrides = useContext(TextContext);
  if (typeof children !== 'string') return <>{children}</>;
  const original = children.trim();
  if (!Object.prototype.hasOwnProperty.call(overrides, original)) return <>{children}</>;
  return <>{children.replace(original, () => overrides[original])}</>;
}
