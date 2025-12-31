'use client';

import { RegionProvider } from '@/components/context/RegionContext';
import HomeContent from '@/components/HomeContent';

export default function CanadaHome() {
    return (
        <RegionProvider value="CA">
            <HomeContent />
        </RegionProvider>
    );
}
