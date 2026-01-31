import React from 'react';
import { useCompetitive } from '../context/CompetitiveContext.jsx';

export const CompetitiveSummaryCard = () => {
    const { stats } = useCompetitive();

    return (
        <div className="cp-card" style={{ background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)' }}>
            <h3 className="cp-text-sub">Total Solved</h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.5rem' }}>
                <span className="cp-stat-value">{stats.totalSolved}</span>
                <span className="cp-text-sub">/ 50</span>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
                <h3 className="cp-text-sub">XP Earned</h3>
                <div className="cp-stat-value" style={{ color: '#F59E0B' }}>
                    {stats.totalXP} <span style={{ fontSize: '1rem', color: '#94A3B8' }}>XP</span>
                </div>
            </div>
        </div>
    );
};

export const ConsistencyCard = () => {
    const { stats } = useCompetitive();

    const getMotivation = (solvedWeekly) => {
        if (solvedWeekly === 0) return "Start your streak today!";
        if (solvedWeekly < 3) return "Great momentum keeps you going!";
        return "Unstoppable! Keep pushing!";
    };

    return (
        <div className="cp-card">
            <h3 className="cp-text-sub">This Week</h3>
            <div className="cp-stat-value" style={{ color: '#22C55E' }}>
                {stats.solvedThisWeek}
            </div>
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '0.5rem' }}>
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#818CF8' }}>
                    {getMotivation(stats.solvedThisWeek)}
                </p>
            </div>
        </div>
    );
};
