const express = require('express');
const cors = require('cors');
const path = require('path');

const chatRouter = require('./routes/chat');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', chatRouter);

app.listen(PORT, () => {
  console.log(`AI Assistant server running on http://localhost:${PORT}`);
});
