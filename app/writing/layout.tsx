import React from 'react';
import ReadingShell from '@/ui/ReadingShell';

export default function WritingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ReadingShell width='reading'>{children}</ReadingShell>;
}
