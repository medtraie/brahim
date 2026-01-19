import { ReactNode } from 'react';

export const Card = ({ children }: { children: ReactNode }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">{children}</div>
);

export const CardHeader = ({ children }: { children: ReactNode }) => (
  <div className="mb-3 flex items-center justify-between">{children}</div>
);

export const CardTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="text-sm font-semibold text-slate-700">{children}</h3>
);
