"use client";

import React, { createContext, useContext, ReactNode } from 'react';

export type RegionCode = 'US' | 'CA';
export type CurrencyCode = 'USD' | 'CAD';

interface RegionData {
    code: RegionCode;
    currency: CurrencyCode;
    currencySymbol: string;
    flag: string;
    name: string;
}

interface RegionContextType {
    region: RegionData;
}

const REGIONS: Record<RegionCode, RegionData> = {
    US: {
        code: 'US',
        currency: 'USD',
        currencySymbol: '$',
        flag: '🇺🇸',
        name: 'United States',
    },
    CA: {
        code: 'CA',
        currency: 'CAD',
        currencySymbol: '$',
        flag: '🇨🇦',
        name: 'Canada',
    },
};

const RegionContext = createContext<RegionContextType | undefined>(undefined);

export function RegionProvider({
    children,
    value
}: {
    children: ReactNode;
    value: RegionCode;
}) {
    return (
        <RegionContext.Provider value={{ region: REGIONS[value] }}>
            {children}
        </RegionContext.Provider>
    );
}

export function useRegion() {
    const context = useContext(RegionContext);
    if (context === undefined) {
        throw new Error('useRegion must be used within a RegionProvider');
    }
    return context;
}
