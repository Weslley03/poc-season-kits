import { drawKit } from "./canvas";
import CLUB_CONFIG from "./config/club.config";

document.getElementById('app')!.innerHTML = `
  <button id="gen"> build new kit </button>

  <canvas id="homeCanvas" width="300" height="420" style="background-color: #f0f0f0;"></canvas>
  <canvas id="awayCanvas" width="300" height="420" style="background-color: #f0f0f0;"></canvas>

  <pre id="out"></pre>
`;

document.getElementById('gen')!.onclick = async () => {
  const r = await fetch('http://localhost:3001/season/advance', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(CLUB_CONFIG),
  });

  const data = await r.json();

  if (!data.home || !data.away) {
    console.error('kits inválidos', data);
    return;
  }

  await drawKit(data.home, 'homeCanvas');
  await drawKit(data.away, 'awayCanvas');

  document.getElementById('out')!.textContent = JSON.stringify(data, null, 2);
};

export async function saveKit(image: string, model: 'homeCanvas' | 'awayCanvas') {
  const modelMap = {
    homeCanvas: 'home',
    awayCanvas: 'away'
  };

  await fetch('http://localhost:3001/save-kit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      club: CLUB_CONFIG.teamName,
      season: CLUB_CONFIG.season,
      type: modelMap[model],
      image,
    }),
  });
}
