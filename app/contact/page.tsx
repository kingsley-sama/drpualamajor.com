import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactView } from '../../components/site/ContactView';

export const metadata: Metadata = {
  title: 'Contact — Dr. Paul Amajor',
  description: 'Have an event, vision or question? Choose a topic so your message reaches the right person.',
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactView />
    </Suspense>
  );
}
