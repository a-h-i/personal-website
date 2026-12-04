import React from 'react';
import ReadingShell from '@/ui/ReadingShell';

export default function PricingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ReadingShell width='wide'>{children}</ReadingShell>;
}
