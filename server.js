import express from 'express';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5175;

app.get('/api/plants', (req, res) => {
  const file = path.join(__dirname, 'public', 'plants.json');
  if (!fs.existsSync(file)) return res.status(500).json({ error: 'plants.json not found' });
  const raw = fs.readFileSync(file, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return res.json(parsed);
  } catch {
    return res.status(500).json({ error: 'invalid plants.json' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Plant API server running on http://localhost:${PORT}`);
});
