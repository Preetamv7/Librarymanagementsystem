import type { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { useSidebar } from '../hooks/useSidebar';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="layout">
      <Navigation />
      <main className={`layout__main ${isCollapsed ? 'layout__main--collapsed' : ''}`}>
        {children}
      </main>
    </div>
  );
}
