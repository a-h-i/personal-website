import React from 'react';
import ReadingShell from '@/ui/ReadingShell';

export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ReadingShell width='reading'>{children}</ReadingShell>;
}
