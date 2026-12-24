import React from 'react';
import '../index.css';
import { StatisticsChoice } from '../components/StatisticsChoice';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <StatisticsChoice />
    </>
  );
}