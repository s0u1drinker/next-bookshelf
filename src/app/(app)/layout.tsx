import type { PropsWithChildren } from 'react';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({ children }: PropsWithChildren) {
  return (
    <>
      <Sidebar />
      <main>{children}</main>
    </>
  );
}
