import React from 'react';

const HealthMetrics = ({ wellnessData }) => {
  const getMetricStatus = (value) => {
    if (value >= 8) return { status: 'Excellent', color: '#4caf50' };
    if (value >= 6) return { status: 'Good', color: '#8bc34a' };
    if (value >= 4) return { status: 'Fair', color: '#ff9800' };
    return { status: 'Needs Attention', color: '#f44336' };
  };

  const metrics = [
    { key: 'mood', label: 'Mood Level', icon: '😊' },
    { key: 'sleep', label: 'Sleep Quality', icon: '😴' },
    { key: 'stress', label: 'Stress Level', icon: '😰' },
    { key: 'energy', label: 'Energy Level', icon: '⚡' },
    { key: 'exercise', label: 'Exercise Activity', icon: '🏃' },
    { key: 'hydration', label: 'Hydration', icon: '💧' }
  ];

  return (
    <div className="card">
      <h2>📈 Health Metrics</h2>
      {metrics.map(metric => {
        const status = getMetricStatus(wellnessData[metric.key]);
        return (
          <div key={metric.key} className="metric-item">
            <div className="metric-label">
              <span style={{ marginRight: '0.5rem' }}>{metric.icon}</span>
              {metric.label}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="metric-value" style={{ color: status.color }}>
                {wellnessData[metric.key]}/10
              </div>
              <div style={{ 
                fontSize: '0.8rem', 
                color: status.color, 
                fontWeight: '600' 
              }}>
                {status.status}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HealthMetrics;
