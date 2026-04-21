import { saveKit } from '../main';

export interface Kit {
  baseColor: string;
  sleeveColor: string;
  collarColor: string;
  pattern?: 'vertical_stripes' | 'horizontal_stripes' | 'diagonal_band' | 'chevron' | 'half_half' | 'pinstripes' | 'waves' | 'solid' | 'gradient' | 'blocks' | 'tonal_pattern'
  patternColor?: string;
  trimColor: string;
}

export async function drawKit(kit: Kit, model: 'homeCanvas' | 'awayCanvas'): Promise<void> {
  const canvas = document.getElementById(model) as HTMLCanvasElement;
  const ctx = canvas.getContext('2d');

  if (!canvas || !ctx) return;

  canvas.width = 600;
  canvas.height = 840;

  canvas.style.width = '300px';
  canvas.style.height = '420px';

  ctx.scale(2, 2);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBase(ctx, kit);
  drawPattern(ctx, kit);
  drawTrim(ctx, kit);

  const image = canvas.toDataURL('image/png');

  await saveKit(image, model);
}

export function drawBase(ctx: CanvasRenderingContext2D, kit: Kit) {
  // corpo
  ctx.fillStyle = kit.baseColor;
  ctx.fillRect(70, 80, 160, 220);

  // manga esquerda
  ctx.fillStyle = kit.sleeveColor;
  ctx.fillRect(20, 90, 50, 80);

  // manga direita
  ctx.fillRect(230, 90, 50, 80);

  // gola
  ctx.fillStyle = kit.collarColor;
  ctx.fillRect(120, 60, 60, 25);
}

export function drawTrim(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.strokeStyle = kit.trimColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(70, 80, 160, 220);
}

function drawVerticalStripes(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';

  for (let x = 80; x < 220; x += 20) {
    ctx.fillRect(x, 80, 10, 220);
  }
}

function drawHorizontalStripes(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';

  for (let y = 90; y < 280; y += 20) {
    ctx.fillRect(70, y, 160, 8);
  }
}

function drawHalfHalf(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';
  ctx.fillRect(70, 80, 80, 220);
}

function drawGradient(ctx: CanvasRenderingContext2D, kit: Kit) {
  const gradient = ctx.createLinearGradient(70, 80, 230, 300);

  gradient.addColorStop(0, kit.baseColor);
  gradient.addColorStop(1, kit.patternColor || '#ffffff');

  ctx.fillStyle = gradient;
  ctx.fillRect(70, 80, 160, 220);
}

function drawBlocks(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';

  ctx.fillRect(70, 80, 80, 110);
  ctx.fillRect(150, 190, 80, 110);
}

function drawPattern(ctx: CanvasRenderingContext2D, kit: Kit) {
  switch (kit.pattern) {
    case 'vertical_stripes':
      drawVerticalStripes(ctx, kit);
      break;

    case 'horizontal_stripes':
      drawHorizontalStripes(ctx, kit);
      break;

    case 'diagonal_band':
      drawDiagonal(ctx, kit);
      break;

    case 'chevron':
      drawChevron(ctx, kit);
      break;

    case 'half_half':
      drawHalfHalf(ctx, kit);
      break;

    case 'gradient':
      drawGradient(ctx, kit);
      break;

    case 'blocks':
      drawBlocks(ctx, kit);
      break;

    case 'solid':
    default:
      break;
  }
}

function drawDiagonal(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';

  ctx.beginPath();
  ctx.moveTo(50, 120);
  ctx.lineTo(110, 80);
  ctx.lineTo(250, 260);
  ctx.lineTo(190, 300);
  ctx.closePath();
  ctx.fill();
}

function drawChevron(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';
  ctx.lineWidth = 12;

  ctx.beginPath();
  ctx.moveTo(90, 140);
  ctx.lineTo(150, 200);
  ctx.lineTo(210, 140);
  ctx.stroke();
}
