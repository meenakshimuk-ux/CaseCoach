// Debrief functionality for CaseCoach
// This file contains the logic for displaying and managing the debrief page

export class DebriefManager {
  constructor(sessionData) {
    this.sessionData = sessionData;
  }

  calculateScores() {
    const turns = this.sessionData.turns;
    let totalStructure = 0;
    let totalHypothesis = 0;
    let totalCommunication = 0;
    
    turns.forEach(turn => {
      totalStructure += turn.scores.structure;
      totalHypothesis += turn.scores.hypothesis;
      totalCommunication += turn.scores.communication;
    });
    
    const avgStructure = Math.round(totalStructure / turns.length);
    const avgHypothesis = Math.round(totalHypothesis / turns.length);
    const avgCommunication = Math.round(totalCommunication / turns.length);
    
    // Calculate data interpretation score (based on turn 3 performance)
    const dataScore = turns.length >= 3 ? turns[2].scores.structure : avgStructure;
    
    // Calculate overall score (weighted average)
    const overall = Math.round(
      avgStructure * 0.3 + 
      avgHypothesis * 0.3 + 
      dataScore * 0.2 + 
      avgCommunication * 0.2
    );
    
    return {
      overall,
      framework: avgStructure,
      hypothesis: avgHypothesis,
      data: dataScore,
      communication: avgCommunication
    };
  }

  getPerformanceLabel(score) {
    if (score >= 90) return 'Offer-ready';
    if (score >= 75) return 'Strong candidate';
    if (score >= 60) return 'Developing';
    return 'Needs practice';
  }

  getPerformanceLabelClass(score) {
    if (score >= 90) return 'label-offer-ready';
    if (score >= 75) return 'label-strong';
    if (score >= 60) return 'label-developing';
    return 'label-practice';
  }

  generateFeedback(turn, turnIndex) {
    const scores = turn.scores;
    let feedback = '';
    
    // Generate specific feedback based on turn and scores
    if (turnIndex === 0) {
      // Opening turn
      if (scores.structure >= 80) {
        feedback += `
          <div class="feedback-callout callout-good">
            <strong>What was done well:</strong> You provided a clear, structured approach to the case with a logical framework.
          </div>
        `;
      } else {
        feedback += `
          <div class="feedback-callout callout-improve">
            <strong>What to improve:</strong> Start with a clearer framework. Structure your approach before diving into specifics.
          </div>
        `;
      }
      
      if (scores.hypothesis >= 70) {
        feedback += `
          <div class="feedback-callout callout-good">
            <strong>Good hypothesis:</strong> You identified key drivers and showed hypothesis-driven thinking.
          </div>
        `;
      } else {
        feedback += `
          <div class="feedback-callout callout-improve">
            <strong>Develop hypotheses:</strong> Form clear hypotheses about what might be causing the issue.
          </div>
        `;
      }
    } else if (turnIndex === 1) {
      // Deep dive turn
      if (scores.structure >= 75) {
        feedback += `
          <div class="feedback-callout callout-good">
            <strong>Strong analysis:</strong> You effectively broke down the problem and explored the most relevant areas.
          </div>
        `;
      } else {
        feedback += `
          <div class="feedback-callout callout-improve">
            <strong>Be more systematic:</strong> Use a more structured approach to analyze each component of your framework.
          </div>
        `;
      }
    } else if (turnIndex === 2) {
      // Data interpretation turn
      if (scores.structure >= 80) {
        feedback += `
          <div class="feedback-callout callout-good">
            <strong>Excellent data interpretation:</strong> You correctly identified what the data means and its implications.
          </div>
        `;
      } else {
        feedback += `
          <div class="feedback-callout callout-improve">
            <strong>Data interpretation:</strong> Focus on what the data tells you and what business implications follow.
          </div>
        `;
      }
    } else if (turnIndex === 3) {
      // Recommendation turn
      if (scores.communication >= 80) {
        feedback += `
          <div class="feedback-callout callout-good">
            <strong>Clear recommendation:</strong> You provided a well-structured, actionable recommendation.
          </div>
        `;
      } else {
        feedback += `
          <div class="feedback-callout callout-improve">
            <strong>Strengthen recommendations:</strong> Make your recommendations more specific and actionable.
          </div>
        `;
      }
    }
    
    return feedback;
  }

  generateDebriefText() {
    const scores = this.calculateScores();
    let text = `CASECOACH DEBRIEF\n`;
    text += `==================\n\n`;
    text += `Case: ${this.sessionData.caseTitle}\n`;
    text += `Type: ${this.sessionData.caseBadge}\n\n`;
    text += `OVERALL SCORE: ${scores.overall}/100\n`;
    
    // Performance label
    let performance = this.getPerformanceLabel(scores.overall);
    text += `Performance: ${performance}\n\n`;
    
    text += `SCORE BREAKDOWN:\n`;
    text += `Framework & structure: ${scores.framework}/100\n`;
    text += `Hypothesis-driven thinking: ${scores.hypothesis}/100\n`;
    text += `Data interpretation: ${scores.data}/100\n`;
    text += `Communication & synthesis: ${scores.communication}/100\n\n`;
    
    text += `TURN-BY-TURN REVIEW:\n`;
    text += `==================\n\n`;
    
    this.sessionData.turns.forEach((turn, index) => {
      text += `Turn ${turn.turnNumber}:\n`;
      text += `Your response: "${turn.userMessage}"\n`;
      text += `Scores: Structure ${turn.scores.structure}, Hypothesis ${turn.scores.hypothesis}, Communication ${turn.scores.communication}\n`;
      text += `Quick feedback: ${turn.scores.oneliner || 'Completed'}\n\n`;
    });
    
    return text;
  }
}