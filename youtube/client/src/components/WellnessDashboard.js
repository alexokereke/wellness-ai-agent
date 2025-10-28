import React from 'react';

const WellnessDashboard = ({ wellnessData, updateWellnessData }) => {
  const wellnessItems = [
    { key: 'mood', label: 'Mood', emoji: '😊', color: '#ff6b6b' },
    { key: 'sleep', label: 'Sleep Quality', emoji: '😴', color: '#4ecdc4' },
    { key: 'stress', label: 'Stress Level', emoji: '😰', color: '#ffa726' },
    { key: 'energy', label: 'Energy', emoji: '⚡', color: '#66bb6a' },
    { key: 'exercise', label: 'Exercise', emoji: '🏃', color: '#ab47bc' },
    { key: 'hydration', label: 'Hydration', emoji: '💧', color: '#42a5f5' }
  ];

  const handleSliderChange = (key, value) => {
    updateWellnessData({ [key]: parseInt(value) });
  };

  return (
    <div className="card">
      <h2>📊 Your Wellness Dashboard</h2>
      <div className="wellness-grid">
        {wellnessItems.map(item => (
          <div key={item.key} className="wellness-item">
            <h3>{item.emoji} {item.label}</h3>
            <div className="wellness-value" style={{ color: item.color }}>
              {wellnessData[item.key]}/10
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={wellnessData[item.key]}
              onChange={(e) => handleSliderChange(item.key, e.target.value)}
              className="wellness-slider"
              style={{ background: `linear-gradient(to right, ${item.color} 0%, ${item.color} ${wellnessData[item.key] * 10}%, rgba(255,255,255,0.2) ${wellnessData[item.key] * 10}%, rgba(255,255,255,0.2) 100%)` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WellnessDashboard;
