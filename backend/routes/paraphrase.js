const express = require('express');
const router = express.Router();

// Simple mock paraphrase implementation — replace with real AI call in production.
function simpleParaphrase(text, mode='standard'){
  // naive replacements + short sentence rearrangement for demo purposes
  const synonyms = {
    "quick": "swift",
    "happy": "content",
    "important": "crucial",
    "use": "utilize",
    "show": "display",
    "change": "modify",
    "people": "individuals",
    "help": "assist"
  };
  let out = text;
  for (const k in synonyms) {
    const re = new RegExp('\\b' + k + '\\b', 'gi');
    out = out.replace(re, synonyms[k]);
  }
  // naive sentence split + reorder small sentences (demo)
  const parts = out.split(/([.!?]\s+)/);
  // shuffle small chance
  if (parts.length > 3) {
    const tmp = parts[0];
    parts[0] = parts[2] || parts[0];
    parts[2] = tmp;
  }
  return out;
}

router.post('/', (req, res) => {
  const { text, mode } = req.body || {};
  if (!text || typeof text !== 'string') return res.status(400).json({ error: 'missing text' });
  // In real app: call external AI model / microservice here
  const result = simpleParaphrase(text, mode);
  res.json({ original: text, paraphrase: result, mode: mode || 'standard' });
});

module.exports = router;
