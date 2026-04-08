export const generateSuggestions = (analysis) => {
  const suggestions = [];

  // Match Score Suggestions
  if (analysis.matchScore < 50) {
    suggestions.push({
      type: 'improvement',
      message: `Your resume matches only ${Math.round(analysis.matchScore)}% of the core skills. Try incorporating more keywords like: ${analysis.missingSkills.critical.join(', ')}.`,
      impact: 'high',
    });
  }

  // Verb Suggestions
  if (analysis.verbScore < 60) {
    suggestions.push({
      type: 'improvement',
      message: 'Use more strong action verbs (e.g., "Spearheaded", "Optimized", "Architected") to describe your achievements.',
      impact: 'medium',
    });
  }

  // Length Suggestions
  if (analysis.details.wordCount < 400) {
    suggestions.push({
      type: 'warning',
      message: 'Your resume is quite short. Consider adding more details about your projects or specific impact in previous roles.',
      impact: 'medium',
    });
  } else if (analysis.details.wordCount > 1000) {
    suggestions.push({
      type: 'warning',
      message: 'Your resume is very long. ATS systems and recruiters prefer concise resumes (typically 1-2 pages).',
      impact: 'low',
    });
  }

  // Section Suggestions
  if (analysis.sectionScore < 80) {
    suggestions.push({
      type: 'improvement',
      message: 'Ensure your resume has clearly labeled sections for "Experience", "Education", and "Skills" for better ATS parsing.',
      impact: 'high',
    });
  }

  // Quantifiable Impact - Check if suggestions already mention quantifiable achievements
  // We can't easily check the resume text here, so we'll add this as a general tip
  if (analysis.score < 80) {
    suggestions.push({
      type: 'improvement',
      message: 'Add more quantifiable achievements (e.g., "Increased efficiency by 20%", "Managed a budget of $50k").',
      impact: 'high',
    });
  }

  // Strengths
  if (analysis.score > 80) {
    suggestions.push({
      type: 'strength',
      message: 'Excellent overall score! Your resume is highly optimized for this role.',
      impact: 'low',
    });
  }

  return suggestions;
};
