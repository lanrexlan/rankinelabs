import type { Metadata } from 'next';
import './page.css';
import OperatorBody from './body';

export const metadata: Metadata = {
  title: 'FloodSight Operator Dashboard — Rankine Innovation Lab',
  description: 'Restricted subscriber and dispatch analytics for FloodSight operators.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <OperatorBody />;
}
