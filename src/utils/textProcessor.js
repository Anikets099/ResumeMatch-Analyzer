import stopWords from '../data/stopWords.json';

export const processText = (text) => {
  // Convert to lowercase
  const lowerText = text.toLowerCase();

  // Remove special characters and numbers, keep spaces
  const cleanText = lowerText.replace(/[^a-z\s]/g, ' ');

  // Tokenize
  const rawTokens = cleanText.split(/\s+/).filter(token => token.length > 0);

  // Remove stop words
  const tokens = rawTokens.filter(token => !stopWords.includes(token));

  // Frequency map
  const frequencyMap = {};
  tokens.forEach(token => {
    frequencyMap[token] = (frequencyMap[token] || 0) + 1;
  });

  return {
    raw: text,
    tokens,
    wordCount: rawTokens.length,
    frequencyMap,
  };
};
