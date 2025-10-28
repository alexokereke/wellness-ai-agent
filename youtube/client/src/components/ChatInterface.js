import React, { useState } from 'react';

const ChatInterface = ({ chatHistory, sendMessage, isLoading }) => {
  const [inputMessage, setInputMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputMessage.trim() && !isLoading) {
      sendMessage(inputMessage.trim());
      setInputMessage('');
    }
  };

  return (
    <div className="card">
      <h2>💬 Chat with Your Wellness AI</h2>
      <div className="chat-container">
        <div className="chat-messages">
          {chatHistory.length === 0 ? (
            <div className="message ai">
              👋 Hi! I'm your Wellness AI Agent. I'm here to help you with your health and wellness journey. 
              You can ask me about:
              <br />• Mood tracking and mental health tips
              <br />• Sleep optimization strategies
              <br />• Stress management techniques
              <br />• Exercise and nutrition advice
              <br />• Goal setting and habit building
              <br /><br />How are you feeling today?
            </div>
          ) : (
            chatHistory.map(message => (
              <div key={message.id} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))
          )}
          {isLoading && (
            <div className="message ai loading">
              <span>AI is thinking...</span>
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="chat-input">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask me anything about your wellness..."
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || !inputMessage.trim()}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
