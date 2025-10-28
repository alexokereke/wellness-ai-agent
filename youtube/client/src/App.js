import React, { useState, useEffect } from 'react';
import './App.css';
import WellnessDashboard from './components/WellnessDashboard';
import ChatInterface from './components/ChatInterface';
import HealthMetrics from './components/HealthMetrics';
import Recommendations from './components/Recommendations';

function App() {
  const [userProfile, setUserProfile] = useState({
    name: 'User',
    age: 25,
    goals: ['improve_mood', 'better_sleep', 'reduce_stress'],
    preferences: {
      exercise_type: 'cardio',
      meditation_style: 'mindfulness',
      notification_frequency: 'daily'
    }
  });

  const [wellnessData, setWellnessData] = useState({
    mood: 7,
    sleep: 8,
    stress: 4,
    energy: 6,
    exercise: 3,
    hydration: 7
  });

  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load user data from localStorage
    const savedProfile = localStorage.getItem('wellnessProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  const updateWellnessData = (newData) => {
    setWellnessData(prev => ({ ...prev, ...newData }));
  };

  const sendMessage = async (message) => {
    setIsLoading(true);
    const userMessage = { id: Date.now(), text: message, sender: 'user' };
    setChatHistory(prev => [...prev, userMessage]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          userProfile,
          wellnessData,
          chatHistory: chatHistory.slice(-5) // Last 5 messages for context
        }),
      });

      const data = await response.json();
      const aiMessage = { id: Date.now() + 1, text: data.response, sender: 'ai' };
      setChatHistory(prev => [...prev, aiMessage]);

      // Update wellness data if AI suggests changes
      if (data.wellnessUpdate) {
        updateWellnessData(data.wellnessUpdate);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = { id: Date.now() + 1, text: 'Sorry, I encountered an error. Please try again.', sender: 'ai' };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🤖 Wellness AI Agent</h1>
        <p>Your personal health and wellness companion</p>
      </header>
      
      <main className="app-main">
        <div className="dashboard-section">
          <WellnessDashboard 
            wellnessData={wellnessData} 
            updateWellnessData={updateWellnessData}
          />
        </div>
        
        <div className="content-grid">
          <div className="chat-section">
            <ChatInterface 
              chatHistory={chatHistory}
              sendMessage={sendMessage}
              isLoading={isLoading}
            />
          </div>
          
          <div className="metrics-section">
            <HealthMetrics wellnessData={wellnessData} />
          </div>
          
          <div className="recommendations-section">
            <Recommendations 
              userProfile={userProfile}
              wellnessData={wellnessData}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
