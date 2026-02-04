const knowledgeBase = require('../data/knowledge');

function tokenize(text) {
  if (!text || typeof text !== 'string') {
    return [];
  }
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // Remove punctuation
    .split(/\s+/)
    .filter(word => word.length > 0);
}

function calculateScore(queryTokens, docTokens) {
  let score = 0;
  const docTokenSet = new Set(docTokens);
  
  queryTokens.forEach(token => {
    if (docTokenSet.has(token)) {
      score++;
    }
  });
  
  return score;
}

function findBestMatch(query, documents = knowledgeBase) {
  const queryTokens = tokenize(query);
  
  if (queryTokens.length === 0) {
    return null;
  }

  let bestMatch = null;
  let highestScore = 0;

  documents.forEach(doc => {
    // Tokenize content and keywords together
    const contentTokens = tokenize(doc.content);
    const keywordTokens = doc.keywords.flatMap(kw => tokenize(kw));
    const titleTokens = tokenize(doc.title);
    const docTokens = [...contentTokens, ...keywordTokens, ...titleTokens];

    const score = calculateScore(queryTokens, docTokens);

    if (score > highestScore) {
      highestScore = score;
      bestMatch = doc;
    }
  });

  // Return null if all scores are 0
  if (highestScore === 0) {
    return null;
  }

  return bestMatch;
}

module.exports = { findBestMatch, tokenize, calculateScore };
