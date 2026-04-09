// Interview logic for CaseCoach
// This file contains the core interview functionality

export class InterviewManager {
  constructor(caseData, apiKey, model, apiUrl) {
    this.caseData = caseData;
    this.apiKey = apiKey;
    this.model = model;
    this.apiUrl = apiUrl;
    this.conversationHistory = [];
    this.currentTurn = 1;
    this.sessionData = {
      caseType: caseData.type,
      caseTitle: caseData.title,
      caseBadge: caseData.badge,
      turns: []
    };
  }

  async startInterview() {
    this.conversationHistory = [];
    
    // Add system message
    this.conversationHistory.push({
      role: 'system',
      content: this.caseData.systemPrompt
    });
    
    // Get first AI message
    const firstMessage = await this.callAI('');
    this.conversationHistory.push({
      role: 'assistant',
      content: firstMessage
    });
    
    return firstMessage;
  }

  async handleUserMessage(userMessage) {
    // Add user message to conversation
    this.conversationHistory.push({
      role: 'user',
      content: userMessage
    });
    
    // Get AI response
    const aiResponse = await this.callAI(userMessage);
    this.conversationHistory.push({
      role: 'assistant',
      content: aiResponse
    });
    
    // Score the user response
    const lastAIMessage = this.conversationHistory[this.conversationHistory.length - 3].content;
    const scoreData = await this.scoreResponse(userMessage, lastAIMessage);
    
    // Save turn data
    this.sessionData.turns.push({
      turnNumber: this.currentTurn,
      userMessage: userMessage,
      aiMessage: aiResponse,
      scores: scoreData
    });
    
    // Increment turn
    this.currentTurn++;
    
    return {
      aiResponse,
      scoreData,
      isComplete: this.currentTurn > 4
    };
  }

  async callAI(userMessage) {
    const messages = [...this.conversationHistory];
    if (userMessage) {
      messages.push({
        role: 'user',
        content: userMessage
      });
    }
    
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.model,
          messages: messages,
          max_tokens: 300,
          temperature: 0.7
        })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('AI call error:', error);
      if (error.message.includes('401')) {
        return 'Error: Invalid API key. Please check your Groq API key in the settings.';
      } else if (error.message.includes('429')) {
        return 'Error: Rate limit hit. Please wait a few seconds and try again.';
      } else {
        return 'Error: Connection failed. Please check your internet connection.';
      }
    }
  }

  async scoreResponse(userMessage, lastAIMessage) {
    const scoringPrompt = `Score this consulting interview response on 3 dimensions from 0-100.
Case context: ${this.caseData.title}. The interviewer asked: "${lastAIMessage}".
The candidate responded: "${userMessage}".
Return ONLY valid JSON, nothing else:
{ structure: <int>, hypothesis: <int>, communication: <int>, oneliner: '<10 words of feedback>' }`;
    
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: 'You are an expert consulting interviewer scoring candidate responses. Always return valid JSON.'
            },
            {
              role: 'user',
              content: scoringPrompt
            }
          ],
          max_tokens: 150,
          temperature: 0.3
        })
      });
      
      if (!response.ok) {
        throw new Error(`Scoring error! status: ${response.status}`);
      }
      
      const data = await response.json();
      const scoreText = data.choices[0].message.content;
      
      try {
        return JSON.parse(scoreText);
      } catch (parseError) {
        console.error('Failed to parse score JSON:', parseError);
        return { structure: 50, hypothesis: 50, communication: 50, oneliner: 'Average response' };
      }
    } catch (error) {
      console.error('Scoring error:', error);
      return { structure: 50, hypothesis: 50, communication: 50, oneliner: 'Scoring unavailable' };
    }
  }

  getSessionData() {
    return this.sessionData;
  }
}