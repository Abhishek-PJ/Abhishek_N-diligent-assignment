const express = require('express');
const cors = require('cors');

const chatRouter = require('./routes/chat');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/api', chatRouter);

app.get('/', (req, res) => {
  res.send('AI Assistant running');
});

app.listen(PORT, () => {
  console.log(`AI Assistant server running on http://localhost:${PORT}`);
});
