import { saveKit } from '../main';

export interface Kit {
  baseColor: string;
  sleeveColor: string;
  collarColor: string;
  pattern?: 'vertical_stripes' | 'horizontal_stripes' | 'diagonal_band' | 'chevron' | 'half_half' | 'pinstripes' | 'waves' | 'solid' | 'gradient' | 'blocks' | 'tonal_pattern';
  patternColor?: string;
  patternScale?: number;
  trimColor: string;
}

const W = 300;
const H = 300;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

let cachedJersey: HTMLImageElement | null = null;

async function getJersey(): Promise<HTMLImageElement> {
  if (!cachedJersey) {
    cachedJersey = await loadImage('/uniforme-neutro-transparent.png');
  }
  return cachedJersey;
}

export async function drawKit(kit: Kit, model: 'homeCanvas' | 'awayCanvas'): Promise<void> {
  const canvas = document.getElementById(model) as HTMLCanvasElement;
  const ctx = canvas.getContext('2d');
  if (!canvas || !ctx) return;

  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  ctx.scale(2, 2);
  ctx.clearRect(0, 0, W, H);

  // preenche com a cor base
  ctx.fillStyle = kit.baseColor;
  ctx.fillRect(0, 0, W, H);

  // cor das mangas (se diferente)
  if (kit.sleeveColor && kit.sleeveColor !== kit.baseColor) {
    ctx.fillStyle = kit.sleeveColor;
    // posições aproximadas das mangas na imagem 1024×1024 escalada para 300×300
    ctx.fillRect(0, 75, 63, 92);    // manga esquerda
    ctx.fillRect(237, 75, 63, 92);  // manga direita
  }

  // padrão sobre a cor base
  drawPattern(ctx, kit);

  const jersey = await getJersey();

  // recorta o canvas à silhueta exata do uniforme
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(jersey, 0, 0, W, H);

  // aplica a textura/sombras do template com multiply:
  // pixels cinzas do template escurecem proporcionalmente as cores abaixo,
  // transferindo dobras de tecido, costuras e volume 3D para qualquer cor de time.
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(jersey, 0, 0, W, H);

  ctx.globalCompositeOperation = 'source-over';

  const image = canvas.toDataURL('image/jpeg', 0.85);
  await saveKit(image, model);
}

function drawPattern(ctx: CanvasRenderingContext2D, kit: Kit) {
  switch (kit.pattern) {
    case 'vertical_stripes':   return drawVerticalStripes(ctx, kit);
    case 'horizontal_stripes': return drawHorizontalStripes(ctx, kit);
    case 'diagonal_band':      return drawDiagonal(ctx, kit);
    case 'chevron':            return drawChevron(ctx, kit);
    case 'half_half':          return drawHalfHalf(ctx, kit);
    case 'gradient':           return drawGradient(ctx, kit);
    case 'blocks':             return drawBlocks(ctx, kit);
    case 'pinstripes':         return drawPinstripes(ctx, kit);
    default: break;
  }
}

function drawVerticalStripes(ctx: CanvasRenderingContext2D, kit: Kit) {
  const scale = kit.patternScale ?? 1;
  const stripeW = Math.max(8, Math.round(16 * scale));
  ctx.fillStyle = kit.patternColor || '#ffffff';
  for (let x = 0; x < W; x += stripeW * 2) {
    ctx.fillRect(x, 0, stripeW, H);
  }
}

function drawHorizontalStripes(ctx: CanvasRenderingContext2D, kit: Kit) {
  const scale = kit.patternScale ?? 1;
  const stripeH = Math.max(8, Math.round(16 * scale));
  ctx.fillStyle = kit.patternColor || '#ffffff';
  for (let y = 0; y < H; y += stripeH * 2) {
    ctx.fillRect(0, y, W, stripeH);
  }
}

function drawPinstripes(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';
  for (let x = 0; x < W; x += 10) {
    ctx.fillRect(x, 0, 2, H);
  }
}

function drawHalfHalf(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';
  ctx.fillRect(0, 0, W / 2, H);
}

function drawGradient(ctx: CanvasRenderingContext2D, kit: Kit) {
  const gradient = ctx.createLinearGradient(0, 0, W, H);
  gradient.addColorStop(0, kit.baseColor);
  gradient.addColorStop(1, kit.patternColor || '#ffffff');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
}

function drawBlocks(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';
  ctx.fillRect(0, 0, W / 2, H / 2);
  ctx.fillRect(W / 2, H / 2, W / 2, H / 2);
}

function drawDiagonal(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.fillStyle = kit.patternColor || '#ffffff';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.3);
  ctx.lineTo(W * 0.4, 0);
  ctx.lineTo(W, H * 0.7);
  ctx.lineTo(W * 0.6, H);
  ctx.closePath();
  ctx.fill();
}

function drawChevron(ctx: CanvasRenderingContext2D, kit: Kit) {
  ctx.strokeStyle = kit.patternColor || '#ffffff';
  ctx.lineWidth = 22;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.38);
  ctx.lineTo(W / 2, H * 0.52);
  ctx.lineTo(W, H * 0.38);
  ctx.stroke();
}
