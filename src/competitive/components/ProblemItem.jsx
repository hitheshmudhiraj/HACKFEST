import React from 'react';

const ProblemItem = ({ problem, onToggle, onSelect }) => {
  const { id, name, description, completed } = problem;

  return (
    <div
      className={`cp-problem-item ${completed ? 'completed' : ''}`}
      onClick={onSelect}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="cp-text-sub" style={{ minWidth: '50px' }}>{id}</span>
          <span style={{ fontWeight: 500 }}>{name}</span>
        </div>
      </div>

      <div
        className={`cp-checkbox ${completed ? 'checked' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          if (!completed) onToggle(id);
        }}
      >
        {completed && '✓'}
      </div>
    </div>
  );
};

export default ProblemItem;
