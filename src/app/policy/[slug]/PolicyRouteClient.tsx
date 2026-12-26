'use client';

import React from 'react';
import { useStore } from '../../../context/StoreContext';
import { PolicyPage } from '../../../views/PolicyPage';

export function PolicyRouteClient({ policyKey }: { policyKey: string }) {
  const { navigate } = useStore();
  return <PolicyPage policyKey={policyKey} onNavigate={navigate} />;
}
