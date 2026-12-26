'use client';

import React from 'react';
import { useStore } from '../../context/StoreContext';
import { AboutPage } from '../../views/AboutPage';

export default function AboutRoutePage() {
  const { navigate } = useStore();
  return <AboutPage onNavigate={navigate} />;
}
