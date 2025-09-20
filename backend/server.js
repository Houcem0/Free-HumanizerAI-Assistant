const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const paraphraseRouter = require('./routes/paraphrase');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// API
app.use('/api/paraphrase', paraphraseRouter);

// Serve frontend in production (when built into ../frontend/dist)
const builtPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(builtPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(builtPath, 'index.html'), err => {
    if (err) res.status(404).send('Not found');
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Quillify backend running on port ${PORT}`));
