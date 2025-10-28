import React from 'react';

const Recommendations = ({ userProfile, wellnessData }) => {
  const generateRecommendations = () => {
    const recommendations = [];

    // Mood recommendations
    if (wellnessData.mood < 6) {
      recommendations.push({
        title: 'Boost Your Mood',
        description: 'Try practicing gratitude journaling, spending time in nature, or listening to uplifting music for 10 minutes.',
        priority: 'high'
      });
    }

    // Sleep recommendations
    if (wellnessData.sleep < 7) {
      recommendations.push({
        title: 'Improve Sleep Quality',
        description: 'Establish a consistent bedtime routine, avoid screens 1 hour before bed, and keep your room cool and dark.',
        priority: 'high'
      });
    }

    // Stress recommendations
    if (wellnessData.stress > 6) {
      recommendations.push({
        title: 'Reduce Stress',
        description: 'Practice deep breathing exercises, try meditation or yoga, and consider talking to someone about your concerns.',
        priority: 'high'
      });
    }

    // Energy recommendations
    if (wellnessData.energy < 6) {
      recommendations.push({
        title: 'Increase Energy',
        description: 'Stay hydrated, eat balanced meals, take short walks, and ensure you\'re getting enough sleep.',
        priority: 'medium'
      });
    }

    // Exercise recommendations
    if (wellnessData.exercise < 5) {
      recommendations.push({
        title: 'Stay Active',
        description: 'Start with 10-minute walks daily, try home workouts, or join a fitness class that interests you.',
        priority: 'medium'
      });
    }

    // Hydration recommendations
    if (wellnessData.hydration < 7) {
      recommendations.push({
        title: 'Stay Hydrated',
        description: 'Aim for 8 glasses of water daily. Set hourly reminders and keep a water bottle nearby.',
        priority: 'medium'
      });
    }

    // General wellness recommendations
    if (wellnessData.mood >= 7 && wellnessData.sleep >= 7 && wellnessData.stress <= 5) {
      recommendations.push({
        title: 'Maintain Your Wellness',
        description: 'Great job! Keep up your healthy habits and consider setting new wellness goals.',
        priority: 'low'
      });
    }

    return recommendations.slice(0, 4); // Show max 4 recommendations
  };

  const recommendations = generateRecommendations();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#f44336';
      case 'medium': return '#ff9800';
      case 'low': return '#4caf50';
      default: return '#2196f3';
    }
  };

  return (
    <div className="card">
      <h2>💡 Personalized Recommendations</h2>
      {recommendations.length === 0 ? (
        <div className="recommendation-item">
          <h4>🎉 You're doing great!</h4>
          <p>Your wellness metrics look excellent. Keep up the great work!</p>
        </div>
      ) : (
        recommendations.map((rec, index) => (
          <div key={index} className="recommendation-item" style={{ borderLeftColor: getPriorityColor(rec.priority) }}>
            <h4>{rec.title}</h4>
            <p>{rec.description}</p>
            <div style={{ 
              fontSize: '0.8rem', 
              color: getPriorityColor(rec.priority),
              fontWeight: '600',
              marginTop: '0.5rem'
            }}>
              Priority: {rec.priority.toUpperCase()}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Recommendations;
