import React, { useState } from 'react';
import ProblemItem from './ProblemItem.jsx';
import ProblemModal from './ProblemModal.jsx';
import { useCompetitive } from '../context/CompetitiveContext.jsx';

const ProblemList = () => {
  const { problems, markComplete, loading, showToast } = useCompetitive();
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'incomplete'
  const [selectedProblem, setSelectedProblem] = useState(null);

  if (loading) return <div className="cp-text-sub">Loading problems...</div>;

  const filteredProblems = problems.filter(p => {
    if (filter === 'completed') return p.completed;
    if (filter === 'incomplete') return !p.completed;
    return true;
  });

  const handleToggle = async (id) => {
    const result = await markComplete(id);
    if (result?.success && result.xpGained > 0) {
      showToast(`🎉 Problem Solved! You Gained +${result.xpGained} XP!`);
    }
  };

  return (
    <div className="cp-card">
      <ProblemModal
        problem={selectedProblem}
        onClose={() => setSelectedProblem(null)}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2 className="cp-heading">Problems</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ background: '#334155', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '0.25rem' }}
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="incomplete">Incomplete</option>
        </select>
      </div>

      <div className="cp-problem-list">
        {filteredProblems.map(p => (
          <ProblemItem
            key={p.id}
            problem={p}
            onToggle={handleToggle}
            onSelect={() => setSelectedProblem(p)}
          />
        ))}
        {filteredProblems.length === 0 && (
          <div className="cp-text-sub" style={{ textAlign: 'center', padding: '2rem' }}>
            No problems found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemList;
