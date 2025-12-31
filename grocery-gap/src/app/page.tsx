'use client';

import { RegionProvider } from '@/components/context/RegionContext';
import HomeContent from '@/components/HomeContent';

export default function Home() {
  return (
    <RegionProvider value="US">
      <HomeContent />
    </RegionProvider>
  );
}
