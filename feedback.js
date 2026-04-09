// Feedback utilities for CaseCoach
// This file contains helper functions for processing and displaying feedback

export function calculateAverageScore(scores) {
  if (!scores || scores.length === 0) return 0;
  const sum = scores.reduce((acc, score) => acc + score, 0);
  return Math.round(sum / scores.length);
}

export function getPerformanceLabel(score) {
  if (score >= 90) return 'Offer-ready';
  if (score >= 75) return 'Strong candidate';
  if (score >= 60) return 'Developing';
  return 'Needs practice';
}

export function getPerformanceLabelClass(score) {
  if (score >= 90) return 'label-offer-ready';
  if (score >= 75) return 'label-strong';
  if (score >= 60) return 'label-developing';
  return 'label-practice';
}

export function generateFeedbackMessage(score, category) {
  const messages = {
    structure: {
      high: 'Excellent structured thinking with clear frameworks',
      medium: 'Good structure, could be more systematic',
      low: 'Needs more structured approach'
    },
    hypothesis: {
      high: 'Strong hypothesis-driven analysis',
      medium: 'Some hypothesis development',
      low: 'Limited hypothesis formation'
    },
    communication: {
      high: 'Clear and concise communication',
      medium: 'Generally clear communication',
      low: 'Communication needs improvement'
    }
  };
  
  let level = 'low';
  if (score >= 80) level = 'high';
  else if (score >= 60) level = 'medium';
  
  return messages[category]?.[level] || 'Average performance';
}