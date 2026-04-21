
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const askToIa = require('./ai-service');

const app = express(); app.use(cors()); app.use(express.json({ limit: '5mb' }));

app.get('/health', (req, res) => res.json({
  ok: true
}));

app.post('/season/advance', async (req, res) => {
  try {
    const clubConfig = req.body;
    const data = await askToIa(clubConfig);

    res.json(data);
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'erro ao gerar uniforme.' });
  }
});

app.post('/save-kit', (req, res) => {
  const { club, season, type, image } = req.body;

  const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
  const dir = path.resolve(`./assets/kits/${season}/${club}`);

  fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(
    `${dir}/${type}.jpg`,
    base64Data,
    'base64'
  );

  res.json({ saved: true });
});

app.listen(3001,()=>console.log('backend on 3001'));
