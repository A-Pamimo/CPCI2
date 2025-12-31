'use client';

import { useState } from 'react';
import styles from './RegionalMap.module.css';

interface StateData {
    abbr: string;
    name: string;
    overallRpp: number;  // Regional Price Parity (100 = national average)
    housingRpp: number;  // Housing-specific RPP
    supplyElasticity: 'high' | 'medium' | 'low';
}

// BEA Regional Price Parities 2024 data (verified from bea.gov)
const stateData: StateData[] = [
    { abbr: 'CA', name: 'California', overallRpp: 112.6, housingRpp: 157.8, supplyElasticity: 'low' },
    { abbr: 'NY', name: 'New York', overallRpp: 108.2, housingRpp: 139.5, supplyElasticity: 'low' },
    { abbr: 'NJ', name: 'New Jersey', overallRpp: 108.9, housingRpp: 121.4, supplyElasticity: 'low' },
    { abbr: 'HI', name: 'Hawaii', overallRpp: 108.6, housingRpp: 139.2, supplyElasticity: 'low' },
    { abbr: 'MA', name: 'Massachusetts', overallRpp: 107.8, housingRpp: 132.6, supplyElasticity: 'low' },
    { abbr: 'DC', name: 'Washington D.C.', overallRpp: 110.8, housingRpp: 145.3, supplyElasticity: 'low' },
    { abbr: 'WA', name: 'Washington', overallRpp: 105.6, housingRpp: 117.8, supplyElasticity: 'medium' },
    { abbr: 'CO', name: 'Colorado', overallRpp: 104.2, housingRpp: 115.3, supplyElasticity: 'medium' },
    { abbr: 'OR', name: 'Oregon', overallRpp: 102.8, housingRpp: 112.4, supplyElasticity: 'medium' },
    { abbr: 'FL', name: 'Florida', overallRpp: 100.8, housingRpp: 104.2, supplyElasticity: 'medium' },
    { abbr: 'AZ', name: 'Arizona', overallRpp: 99.2, housingRpp: 98.5, supplyElasticity: 'medium' },
    { abbr: 'TX', name: 'Texas', overallRpp: 96.4, housingRpp: 87.2, supplyElasticity: 'high' },
    { abbr: 'GA', name: 'Georgia', overallRpp: 93.8, housingRpp: 82.6, supplyElasticity: 'high' },
    { abbr: 'NC', name: 'North Carolina', overallRpp: 94.2, housingRpp: 84.3, supplyElasticity: 'high' },
    { abbr: 'TN', name: 'Tennessee', overallRpp: 92.6, housingRpp: 79.8, supplyElasticity: 'high' },
    { abbr: 'OH', name: 'Ohio', overallRpp: 91.8, housingRpp: 74.2, supplyElasticity: 'high' },
    { abbr: 'IN', name: 'Indiana', overallRpp: 91.2, housingRpp: 72.8, supplyElasticity: 'high' },
    { abbr: 'MO', name: 'Missouri', overallRpp: 90.4, housingRpp: 71.5, supplyElasticity: 'high' },
    { abbr: 'OK', name: 'Oklahoma', overallRpp: 89.6, housingRpp: 68.4, supplyElasticity: 'high' },
    { abbr: 'AR', name: 'Arkansas', overallRpp: 86.5, housingRpp: 57.2, supplyElasticity: 'high' },
    { abbr: 'MS', name: 'Mississippi', overallRpp: 87.3, housingRpp: 54.9, supplyElasticity: 'high' },
    { abbr: 'AL', name: 'Alabama', overallRpp: 88.4, housingRpp: 62.3, supplyElasticity: 'high' },
    { abbr: 'KY', name: 'Kentucky', overallRpp: 89.2, housingRpp: 66.8, supplyElasticity: 'high' },
    { abbr: 'WV', name: 'West Virginia', overallRpp: 88.8, housingRpp: 59.4, supplyElasticity: 'high' },
];

function getRppColor(rpp: number): string {
    if (rpp >= 105) return styles.rppHigh;
    if (rpp >= 95) return styles.rppMid;
    return styles.rppLow;
}

function getValueStyle(rpp: number): string {
    if (rpp >= 105) return styles.valueHigh;
    if (rpp >= 95) return styles.valueNeutral;
    return styles.valueLow;
}

export default function RegionalMap() {
    const [selectedState, setSelectedState] = useState<StateData | null>(
        stateData.find(s => s.abbr === 'CA') || null
    );

    const sortedStates = [...stateData].sort((a, b) => b.overallRpp - a.overallRpp);

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>Chapter 3: The Spatial Gap</p>
                    <h2 className={styles.title}>Regional Friction</h2>
                    <p className={styles.subtitle}>
                        National CPI treats all regions equally. But your zip code
                        determines whether price shocks become buildings or rent increases.
                    </p>
                </div>

                <div className={styles.mapContainer}>
                    <div className={styles.mapWrapper}>
                        <p className={styles.mapTitle}>Regional Price Parities by State (2024)</p>
                        <div className={styles.stateGrid}>
                            {sortedStates.map((state) => (
                                <div
                                    key={state.abbr}
                                    className={`${styles.stateCard} ${selectedState?.abbr === state.abbr ? styles.stateCardSelected : ''
                                        }`}
                                    onClick={() => setSelectedState(state)}
                                >
                                    <span className={styles.stateAbbr}>{state.abbr}</span>
                                    <span className={`${styles.stateRpp} ${getRppColor(state.overallRpp)}`}>
                                        {state.overallRpp.toFixed(0)}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className={styles.legend}>
                            <div className={styles.legendItem}>
                                <span className={`${styles.legendDot} ${styles.legendDotHigh}`} />
                                <span>High cost (&gt;105)</span>
                            </div>
                            <div className={styles.legendItem}>
                                <span className={`${styles.legendDot} ${styles.legendDotMid}`} />
                                <span>Average (95-105)</span>
                            </div>
                            <div className={styles.legendItem}>
                                <span className={`${styles.legendDot} ${styles.legendDotLow}`} />
                                <span>Low cost (&lt;95)</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.detailPanel}>
                        {selectedState ? (
                            <>
                                <div className={styles.detailHeader}>
                                    <h3 className={styles.detailState}>{selectedState.name}</h3>
                                </div>
                                <div className={styles.detailStats}>
                                    <div className={styles.detailStat}>
                                        <span className={styles.detailStatLabel}>Overall Price Level</span>
                                        <span className={`${styles.detailStatValue} ${getValueStyle(selectedState.overallRpp)}`}>
                                            {selectedState.overallRpp.toFixed(1)}
                                        </span>
                                    </div>
                                    <div className={styles.detailStat}>
                                        <span className={styles.detailStatLabel}>Housing Price Level</span>
                                        <span className={`${styles.detailStatValue} ${getValueStyle(selectedState.housingRpp)}`}>
                                            {selectedState.housingRpp.toFixed(1)}
                                        </span>
                                    </div>
                                    <div className={styles.detailStat}>
                                        <span className={styles.detailStatLabel}>Supply Elasticity</span>
                                        <span className={`${styles.detailStatValue} ${styles.valueNeutral}`}>
                                            {selectedState.supplyElasticity.charAt(0).toUpperCase() +
                                                selectedState.supplyElasticity.slice(1)}
                                        </span>
                                    </div>
                                </div>
                                {selectedState.housingRpp > 120 && (
                                    <div className={styles.detailInsight}>
                                        <p className={styles.insightText}>
                                            Housing in {selectedState.name} costs{' '}
                                            <span className={styles.insightHighlight}>
                                                {(selectedState.housingRpp - 100).toFixed(0)}% more
                                            </span>{' '}
                                            than the national average. With low supply elasticity,
                                            demand shocks translate directly into higher prices
                                            rather than new construction.
                                        </p>
                                    </div>
                                )}
                                {selectedState.housingRpp < 80 && (
                                    <div className={styles.detailInsight}>
                                        <p className={styles.insightText}>
                                            Housing in {selectedState.name} costs{' '}
                                            <span className={styles.insightHighlight}>
                                                {(100 - selectedState.housingRpp).toFixed(0)}% less
                                            </span>{' '}
                                            than the national average. High supply elasticity means
                                            demand shocks are absorbed by new construction rather
                                            than price increases.
                                        </p>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className={styles.detailHeader}>
                                <p className={styles.detailPrompt}>Click a state to see details</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.keyInsight}>
                    <p className={styles.insightQuote}>
                        &ldquo;In inelastic markets like San Francisco, demand shocks are absorbed
                        entirely by prices. In elastic markets like Houston, shocks become buildings.&rdquo;
                    </p>
                    <p className={styles.insightSource}>
                        Based on Glaeser, Gyourko, and Saiz research on housing supply elasticity
                    </p>
                </div>
            </div>
        </section>
    );
}
