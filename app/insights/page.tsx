import type { Metadata } from 'next';
import { InsightsView } from '../../components/site/InsightsView';
import { Newsletter } from '../../components/site/Newsletter';

export const metadata: Metadata = {
  title: 'Insights — Dr. Paul Amajor',
  description:
    'Essays on leadership, health equity, faith and purpose — from Dr. Amajor’s work in hospitals, boardrooms and classrooms.',
};

export default function InsightsPage() {
  return (
    <>
      <InsightsView />
      <Newsletter />
    </>
  );
}
