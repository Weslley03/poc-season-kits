require('dotenv').config();

const getPrompt = require('../prompt');

const debug = false

async function askToIa(clubConfig) {
  try {
    const key = process.env.OPENROUTER_KEY;
    const prompt = getPrompt(clubConfig);

    const response = await fetch(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'HTTP-Referer': 'http://poc-season-kits@v1.com',
          'X-OpenRouter-Title': 'poc-season-kits@v1',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        }),
      }
    );

    const json = await response.json();

    if (debug) {
      console.log('status:', response.status);
      console.log(JSON.stringify(json, null, 2));
    }

    const raw = json.choices?.[0]?.message?.content;

    if (!raw) {
      throw new Error('resposta sem content.');
    }

    const cleaned = raw
      .replace(/```json\s*/i, '')
      .replace(/```/g, '')
      .trim();

    return JSON.parse(cleaned);
  } catch (error) {
    console.error('erro ao fazer request.');
    console.error(error);
  }
}

module.exports = askToIa;
