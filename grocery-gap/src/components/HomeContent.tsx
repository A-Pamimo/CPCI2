'use client';

import Hero from './sections/Hero';
import GroceryTest from './sections/GroceryTest';
import FrequencyBias from './sections/FrequencyBias';
import Shrinkflation from './sections/Shrinkflation';
import RegionalMap from './sections/RegionalMap';
import RegionalMapCA from './sections/RegionalMapCA';
import Calculator from './sections/Calculator';
import { useRegion } from './context/RegionContext';

export default function HomeContent() {
    const { region } = useRegion();
    const isCanada = region.code === 'CA';

    return (
        <main>
            <Hero />
            <GroceryTest />
            <FrequencyBias />
            <Shrinkflation />
            {isCanada ? <RegionalMapCA /> : <RegionalMap />}
            <Calculator />
        </main>
    );
}
