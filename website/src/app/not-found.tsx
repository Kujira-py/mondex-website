import type { Metadata } from 'next';
import { NotFound } from '@/components/NotFound';

export const metadata: Metadata = {
  title: 'Page not found · MonDex',
  robots: { index: false, follow: true },
};
export default function Page() {
  return <NotFound />;
}
