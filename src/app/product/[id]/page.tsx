import React from 'react';
import { ProductRouteClient } from './ProductRouteClient';

export default async function ProductRoutePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProductRouteClient productId={decodeURIComponent(id)} />;
}
