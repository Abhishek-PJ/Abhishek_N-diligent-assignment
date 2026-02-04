const express = require('express');
const router = express.Router();
const knowledgeBase = require('../data/knowledge');
const { findBestMatch } = require('../services/retriever');
const { generateAnswer } = require('../services/llm');

router.post('/', (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Message is required and must be a string'
      });
    }

    const bestMatch = findBestMatch(message, knowledgeBase);
    const reply = generateAnswer(message, bestMatch);

    res.json({
      reply: reply,
      source: bestMatch ? bestMatch.title : null
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'An error occurred while processing your request'
    });
  }
});

module.exports = router;
