'use client';

import React from 'react';
import { useStore } from '../../context/StoreContext';
import { EventsPage } from '../../views/EventsPage';

export default function EventsRoutePage() {
  const { navigate } = useStore();
  return <EventsPage onNavigate={navigate} />;
}
