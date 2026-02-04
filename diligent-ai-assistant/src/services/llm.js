function generateAnswer(query, document) {
  if (!document) {
    return "I could not find this information in the company knowledge base. Please contact HR.";
  }

  const greetings = [
    "Great question!",
    "Happy to help!",
    "Thanks for asking!",
    "I can help with that!"
  ];
  
  const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
  
  const response = `${randomGreeting} Based on our ${document.title.toLowerCase()}, here's what you need to know:\n\n${document.content}\n\nIs there anything else you'd like to know about this or any other company policy?`;

  return response;
}

module.exports = { generateAnswer };
