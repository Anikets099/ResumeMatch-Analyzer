import actionWords from '../data/actionWords.json';

export const calculateATSScore = (
  processedResume,
  requiredSkills
) => {
  const { tokens, frequencyMap, wordCount } = processedResume;

  // 1. Keyword Match Score
  const matchedSkills = requiredSkills.filter(skill => {
    const skillLower = skill.toLowerCase();
    // Check for exact match or if the skill is part of a token (e.g., "react.js" in "react")
    return tokens.some(token => token === skillLower || skillLower.includes(token));
  });
  
  const uniqueMatchedSkills = Array.from(new Set(matchedSkills));
  const matchScore = (uniqueMatchedSkills.length / requiredSkills.length) * 100;

  // 2. Skill Density (Frequency of skills in the resume)
  const totalSkillMentions = Object.entries(frequencyMap)
    .filter(([word]) => requiredSkills.some(s => s.toLowerCase() === word))
    .reduce((acc, [_, count]) => acc + count, 0);
  
  const skillDensity = Math.min((totalSkillMentions / tokens.length) * 500, 100);

  // 3. Action Verb Usage
  const usedVerbs = tokens.filter(token => actionWords.includes(token));
  const uniqueVerbs = Array.from(new Set(usedVerbs));
  const verbScore = Math.min((uniqueVerbs.length / 15) * 100, 100);

  // 4. Length Optimization (Ideal: 400-800 words)
  let lengthScore = 0;
  if (wordCount >= 400 && wordCount <= 800) {
    lengthScore = 100;
  } else if (wordCount > 800) {
    lengthScore = Math.max(100 - (wordCount - 800) / 10, 50);
  } else {
    lengthScore = Math.max((wordCount / 400) * 100, 30);
  }

  // 5. Section Detection (Mock detection based on keywords)
  const sections = ['education', 'experience', 'skills', 'projects', 'summary'];
  const detectedSections = sections.filter(section => 
    processedResume.raw.toLowerCase().includes(section)
  );
  const sectionScore = (detectedSections.length / sections.length) * 100;

  // Weighted Final Score
  // 40% Match, 20% Verbs, 15% Density, 15% Sections, 10% Length
  const finalScore = Math.round(
    (matchScore * 0.4) +
    (verbScore * 0.2) +
    (skillDensity * 0.15) +
    (sectionScore * 0.15) +
    (lengthScore * 0.1)
  );

  // Missing Skills Categorization
  const missing = requiredSkills.filter(s => !uniqueMatchedSkills.includes(s));
  const missingCount = missing.length;
  
  // Handle edge case when there are no missing skills
  const criticalCount = missingCount > 0 ? Math.ceil(missingCount * 0.4) : 0;
  const recommendedCount = missingCount > 0 ? Math.ceil(missingCount * 0.7) : 0;
  
  const missingSkills = {
    critical: missing.slice(0, criticalCount),
    recommended: missing.slice(criticalCount, recommendedCount),
    optional: missing.slice(recommendedCount),
  };

  return {
    score: finalScore,
    matchScore,
    skillDensity,
    verbScore,
    lengthScore,
    sectionScore,
    matchedSkills: uniqueMatchedSkills,
    missingSkills,
    details: {
      wordCount,
      verbCount: uniqueVerbs.length,
      skillCount: uniqueMatchedSkills.length,
    }
  };
};
