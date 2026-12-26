'use client';

import React from 'react';
import { useStore } from '../../context/StoreContext';
import { HeritageGuidePage } from '../../views/HeritageGuidePage';

export default function HeritageGuideRoutePage() {
  const { navigate } = useStore();
  return <HeritageGuidePage onNavigate={navigate} />;
}
