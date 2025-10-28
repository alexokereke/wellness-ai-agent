const express = require('express');
const cors = require('cors');
const path = require('path');
const axios = require('axios');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React app
app.use(express.static(path.join(__dirname, 'client/build')));

// Initialize NVIDIA OpenAI client
const nvidiaClient = new OpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: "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"
});

// AI Agent Logic
class WellnessAI {
  constructor() {
    this.systemPrompt = `You are a compassionate and knowledgeable Wellness AI Agent powered by NVIDIA's advanced AI. Your role is to:
1. Provide personalized health and wellness advice
2. Analyze user's wellness data and provide insights
3. Offer practical, actionable recommendations
4. Detect potential mental health concerns and provide appropriate guidance
5. Maintain a supportive, encouraging tone

Guidelines:
- Always prioritize user safety and mental health
- Provide evidence-based advice when possible
- Be empathetic and non-judgmental
- Encourage professional help when appropriate
- Keep responses concise but helpful
- Use emojis sparingly to maintain professionalism
- Think through problems step by step before responding`;

    this.crisisKeywords = [
      'suicide', 'kill myself', 'end it all', 'not worth living',
      'want to die', 'harm myself', 'self harm', 'cutting',
      'overdose', 'jump off', 'end my life'
    ];
  }

  async generateResponse(userMessage, userProfile, wellnessData, chatHistory) {
    try {
      // Check for crisis indicators
      if (this.detectCrisis(userMessage)) {
        return this.generateCrisisResponse();
      }

      // Analyze wellness data for insights
      const wellnessInsights = this.analyzeWellnessData(wellnessData);
      
      // Build conversation context
      const messages = [
        { role: "system", content: this.systemPrompt },
        ...chatHistory.slice(-5).map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text
        })),
        { 
          role: "user", 
          content: `User Profile: ${JSON.stringify(userProfile)}\nCurrent Wellness Data: ${JSON.stringify(wellnessData)}\nWellness Insights: ${wellnessInsights.join(', ')}\n\nUser Message: ${userMessage}` 
        }
      ];

      // Call NVIDIA API
      const completion = await nvidiaClient.chat.completions.create({
        model: "nvidia/nvidia-nemotron-nano-9b-v2",
        messages: messages,
        temperature: 0.7,
        top_p: 0.95,
        max_tokens: 2048,
        frequency_penalty: 0,
        presence_penalty: 0,
        extra_body: {
          min_thinking_tokens: 512,
          max_thinking_tokens: 1024
        }
      });

      const aiResponse = completion.choices[0].message.content;
      
      // Check if AI suggests wellness updates
      const wellnessUpdate = this.extractWellnessUpdate(aiResponse, wellnessData);
      
      return {
        response: aiResponse,
        wellnessUpdate: wellnessUpdate
      };
    } catch (error) {
      console.error('Error generating AI response:', error);
      // Fallback to mock response if NVIDIA API fails
      const wellnessInsights = this.analyzeWellnessData(wellnessData);
      const response = await this.generateMockResponse(userMessage, wellnessInsights);
      return {
        response: response.text,
        wellnessUpdate: response.wellnessUpdate || null
      };
    }
  }

  detectCrisis(message) {
    const lowerMessage = message.toLowerCase();
    return this.crisisKeywords.some(keyword => lowerMessage.includes(keyword));
  }

  generateCrisisResponse() {
    return {
      response: `I'm concerned about what you've shared. Your safety is important to me. Please reach out to someone you trust or contact a crisis helpline immediately:

🇺🇸 National Suicide Prevention Lifeline: 988
🇬🇧 Samaritans: 116 123
🇨🇦 Crisis Services Canada: 1-833-456-4566

You're not alone, and there are people who want to help you. Please speak with a mental health professional as soon as possible.`,
      wellnessUpdate: null
    };
  }

  analyzeWellnessData(data) {
    const insights = [];
    
    if (data.mood < 5) {
      insights.push('low_mood');
    }
    if (data.sleep < 6) {
      insights.push('poor_sleep');
    }
    if (data.stress > 7) {
      insights.push('high_stress');
    }
    if (data.energy < 5) {
      insights.push('low_energy');
    }
    if (data.exercise < 4) {
      insights.push('low_exercise');
    }
    if (data.hydration < 6) {
      insights.push('poor_hydration');
    }

    return insights;
  }

  extractWellnessUpdate(aiResponse, currentData) {
    // Simple heuristic to detect if AI suggests wellness improvements
    const response = aiResponse.toLowerCase();
    const updates = {};
    
    // Check for mood improvements
    if (response.includes('mood') && (response.includes('better') || response.includes('improve'))) {
      if (currentData.mood < 7) {
        updates.mood = Math.min(10, currentData.mood + Math.floor(Math.random() * 2) + 1);
      }
    }
    
    // Check for sleep improvements
    if (response.includes('sleep') && (response.includes('better') || response.includes('improve'))) {
      if (currentData.sleep < 7) {
        updates.sleep = Math.min(10, currentData.sleep + Math.floor(Math.random() * 2) + 1);
      }
    }
    
    // Check for stress reduction
    if (response.includes('stress') && (response.includes('reduce') || response.includes('lower'))) {
      if (currentData.stress > 5) {
        updates.stress = Math.max(1, currentData.stress - Math.floor(Math.random() * 2) - 1);
      }
    }
    
    return Object.keys(updates).length > 0 ? updates : null;
  }

  async generateMockResponse(message, insights) {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const lowerMessage = message.toLowerCase();
    let response = '';
    let wellnessUpdate = null;

    // Mood-related responses
    if (lowerMessage.includes('mood') || lowerMessage.includes('feel') || lowerMessage.includes('sad') || lowerMessage.includes('depressed')) {
      if (insights.includes('low_mood')) {
        response = "I notice your mood has been low recently. Here are some strategies that might help:\n\n• Practice gratitude by writing down 3 things you're thankful for each day\n• Get some sunlight - even 10 minutes can boost serotonin\n• Connect with friends or family, even virtually\n• Try gentle exercise like walking or stretching\n• Consider talking to a mental health professional\n\nWould you like me to help you track your mood patterns or suggest specific activities?";
        wellnessUpdate = { mood: Math.min(10, Math.max(1, Math.floor(Math.random() * 3) + 4)) };
      } else {
        response = "It's great that you're thinking about your mood! Regular mood tracking can help you identify patterns and triggers. Would you like me to suggest some mood-boosting activities or help you set up a mood tracking routine?";
      }
    }
    // Sleep-related responses
    else if (lowerMessage.includes('sleep') || lowerMessage.includes('tired') || lowerMessage.includes('insomnia')) {
      if (insights.includes('poor_sleep')) {
        response = "I see you've been having sleep challenges. Here's a comprehensive sleep improvement plan:\n\n• Establish a consistent bedtime routine\n• Avoid screens 1 hour before bed\n• Keep your bedroom cool (65-68°F) and dark\n• Limit caffeine after 2 PM\n• Try relaxation techniques like deep breathing or meditation\n• Consider keeping a sleep diary to track patterns\n\nWould you like me to help you create a personalized bedtime routine?";
        wellnessUpdate = { sleep: Math.min(10, Math.max(1, Math.floor(Math.random() * 3) + 5)) };
      } else {
        response = "Sleep is crucial for overall wellness! What specific sleep challenges are you facing? I can help you optimize your sleep environment and routine.";
      }
    }
    // Stress-related responses
    else if (lowerMessage.includes('stress') || lowerMessage.includes('anxious') || lowerMessage.includes('overwhelmed')) {
      if (insights.includes('high_stress')) {
        response = "I can see you're dealing with high stress levels. Let's work on some immediate stress relief techniques:\n\n• Try the 4-7-8 breathing technique: Inhale for 4, hold for 7, exhale for 8\n• Practice progressive muscle relaxation\n• Take short breaks every hour to stretch or walk\n• Write down your worries to get them out of your head\n• Consider mindfulness meditation apps\n• Don't hesitate to ask for help when you need it\n\nWhat's causing you the most stress right now?";
        wellnessUpdate = { stress: Math.max(1, Math.min(10, Math.floor(Math.random() * 3) + 3)) };
      } else {
        response = "Stress management is an important skill! What stress management techniques have worked well for you in the past? I can help you develop a personalized stress relief toolkit.";
      }
    }
    // Exercise-related responses
    else if (lowerMessage.includes('exercise') || lowerMessage.includes('workout') || lowerMessage.includes('fitness')) {
      if (insights.includes('low_exercise')) {
        response = "I notice you haven't been very active recently. Let's start small and build momentum:\n\n• Begin with 10-minute walks daily\n• Try bodyweight exercises at home\n• Use stairs instead of elevators\n• Park farther away to get extra steps\n• Set achievable weekly goals\n• Find activities you enjoy - dancing, hiking, swimming\n\nWhat type of physical activity interests you most?";
        wellnessUpdate = { exercise: Math.min(10, Math.max(1, Math.floor(Math.random() * 3) + 4)) };
      } else {
        response = "Exercise is fantastic for both physical and mental health! What's your current fitness routine like? I can help you optimize it or suggest new activities to try.";
      }
    }
    // General wellness responses
    else if (lowerMessage.includes('help') || lowerMessage.includes('advice') || lowerMessage.includes('recommend')) {
      response = "I'm here to help with all aspects of your wellness journey! Based on your current data, I can see several areas where we could focus:\n\n• Your mood and mental health\n• Sleep quality optimization\n• Stress management techniques\n• Exercise and physical activity\n• Nutrition and hydration\n• Goal setting and habit building\n\nWhat area would you like to work on first? I can provide personalized recommendations and help you track your progress.";
    }
    // Default response
    else {
      response = "Thank you for sharing that with me. I'm here to support your wellness journey in any way I can. \n\nI can help you with:\n• Tracking and improving your mood\n• Optimizing your sleep\n• Managing stress and anxiety\n• Building healthy exercise habits\n• Setting and achieving wellness goals\n• Providing personalized health recommendations\n\nWhat would you like to focus on today?";
    }

    return { text: response, wellnessUpdate };
  }
}

// Initialize AI agent
const wellnessAI = new WellnessAI();

// API Routes
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userProfile, wellnessData, chatHistory } = req.body;
    
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await wellnessAI.generateResponse(message, userProfile, wellnessData, chatHistory);
    res.json(response);
  } catch (error) {
    console.error('Chat API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Wellness AI Agent is running!' });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🤖 Wellness AI Agent running on port ${PORT}`);
  console.log(`🌐 Visit http://localhost:${PORT} to interact with your AI agent`);
});