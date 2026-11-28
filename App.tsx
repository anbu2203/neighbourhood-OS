import React, { useState } from 'react';
import type { NeighbourhoodWorkspaceState } from './types';

const initialBlankState: NeighbourhoodWorkspaceState = {
  lang: 'en',
  activeTab: 'setup',
  issueFilterScope: 'all',
  showIntroOnLoad: true,
  tutorialStep: 0,
  org: {
    name: '',
    regNumber: '',
    orgType: 'Apartment Association / RWA',
    contactEmail: '',
    contactPhone: '',
    billingCycle: 'Monthly',
    city: '',
    wardOrLocality: '',
    totalUnits: ''
  },
  units: [],
  residents: [],
  issues: [],
  notices: [],
  polls: [],
  transactions: [],
  documents: []
};

export default function App() {
  const [state, setState] = useState<NeighbourhoodWorkspaceState>(initialBlankState);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h1 className="text-xl font-bold text-teal-950">Neighbourhood OS</h1>
        <p className="text-sm text-slate-600 mt-1">
          Blank-slate multi-tenant MVP ready for your association data ({state.units.length} units,{' '}
          {state.residents.length} residents, {state.issues.length} tickets).
        </p>
      </div>
    </main>
  );
}
