import React from 'react';
import { PolicyRouteClient } from './PolicyRouteClient';

export default async function PolicyRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PolicyRouteClient policyKey={decodeURIComponent(slug)} />;
}
