'use client';
import { createContext, useState, type ReactNode, type Dispatch, type SetStateAction } from 'react';
import type { ScenarioId } from '@/lib/cases/compare';

type Amounts = Partial<Record<ScenarioId, string>>;
export const ComparisonContext = createContext<[Amounts, Dispatch<SetStateAction<Amounts>>] | null>(null);

// Preserve only the current tab's examples on the trip from the homepage to /compare.
export default function ComparisonState({ children }: { children: ReactNode }) {
  const state = useState<Amounts>({});
  return <ComparisonContext.Provider value={state}>{children}</ComparisonContext.Provider>;
}
