import { bankLogoSrc } from './LoginView';
import { RaastQRData, buildPayload, qrMatrix, formatPKR, formatTime, instructions } from './raastQR';

const GREEN = '#0b6b3a', DEEP = '#084c2e', INK = '#0c3b22', GOLD = '#d4a72c', MUTED = '#5c6660';

/** Draws the whole payment card at print resolution (1200 × 2000) and returns a PNG data URL. */
export async function renderCardPNG(d: RaastQRData): Promise<string> {
  const W = 1200, H = 2000;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  const font = (w: number, s: number) => `${w} ${s}px Arial, Helvetica, sans-serif`;
  const dynamic = d.type === 'dynamic';

  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);

  // Header
  x.fillStyle = GREEN; x.fillRect(0, 0, W, 360);
  x.fillStyle = GOLD; x.fillRect(0, 354, W, 8);
  const logo = await loadImage(bankLogoSrc);
  roundRect(x, 70, 52, 120, 120, 22); x.fillStyle = '#fff'; x.fill();
  x.strokeStyle = GOLD; x.lineWidth = 4; x.stroke();
  if (logo) x.drawImage(logo, 76, 58, 108, 108); else drawEmblem(x, 86, 64, 2.2);
  x.fillStyle = '#fff'; x.font = font(700, 42); x.textBaseline = 'middle'; x.textAlign = 'left';
  x.fillText('Bank AL Habib', 216, 112);
  const chip = dynamic ? 'DYNAMIC QR' : 'STATIC QR';
  x.font = font(700, 30);
  const cw = x.measureText(chip).width + 56;
  roundRect(x, W - 80 - cw, 82, cw, 60, 30); x.fillStyle = GOLD; x.fill();
  x.fillStyle = DEEP; x.textAlign = 'center'; x.fillText(chip, W - 80 - cw / 2, 113);
  x.fillStyle = '#fff'; x.font = font(700, 88); x.fillText('Pay with Raast', W / 2, 262);

  // Merchant
  x.fillStyle = INK; x.font = font(700, 54); x.fillText(d.merchantName, W / 2, 450);
  x.fillStyle = MUTED; x.font = font(400, 32); x.fillText(d.businessName, W / 2, 506);

  // QR with quiet zone
  const { size, on } = qrMatrix(buildPayload(d));
  const box = size + 8, px = Math.floor(620 / box), side = px * box;
  const qx = (W - side) / 2, qy = 560;
  roundRect(x, qx - 14, qy - 14, side + 28, side + 28, 24); x.fillStyle = '#fff'; x.fill();
  x.strokeStyle = '#d6e3da'; x.lineWidth = 3; x.stroke();
  x.fillStyle = '#062a17';
  for (let r = 0; r < size; r++) for (let col = 0; col < size; col++) if (on(r, col)) x.fillRect(qx + (col + 4) * px, qy + (r + 4) * px, px, px);

  // Amount / expiry
  let y = qy + side + 90;
  if (dynamic && d.amount) {
    x.fillStyle = GREEN; x.font = font(700, 68); x.fillText(formatPKR(d.amount), W / 2, y);
    if (d.expiresAt) { x.fillStyle = MUTED; x.font = font(400, 32); x.fillText('Valid until ' + formatTime(d.expiresAt), W / 2, y + 62); }
    y += 140;
  } else {
    x.fillStyle = MUTED; x.font = font(400, 34); x.fillText('Any amount · entered by the customer', W / 2, y); y += 80;
  }

  // IDs
  const ids = [['MID', d.mid], ['TID', d.tid], ...(d.reference ? [['REF', d.reference]] : [])];
  roundRect(x, 80, y, W - 160, 110, 18); x.fillStyle = '#f1f6f2'; x.fill();
  const colW = (W - 160) / ids.length;
  ids.forEach(([k, v], i) => {
    const cx = 80 + colW * i + colW / 2;
    x.fillStyle = MUTED; x.font = font(700, 24); x.fillText(k, cx, y + 36);
    x.fillStyle = INK; x.font = font(700, 32); x.fillText(v, cx, y + 76);
  });
  y += 170;

  // Instructions
  x.textAlign = 'left';
  instructions(d.type).forEach((s, i) => {
    x.beginPath(); x.arc(112, y + 2, 24, 0, Math.PI * 2); x.fillStyle = GREEN; x.fill();
    x.fillStyle = '#fff'; x.font = font(700, 26); x.textAlign = 'center'; x.fillText(String(i + 1), 112, y + 3);
    x.textAlign = 'left'; x.fillStyle = INK; x.font = font(400, 31);
    const lines = wrap(x, s, W - 160 - 90);
    lines.forEach((l, j) => x.fillText(l, 160, y + j * 42));
    y += lines.length * 42 + 30;
  });

  // Footer
  x.fillStyle = GREEN; x.fillRect(0, H - 90, W, 90);
  x.fillStyle = '#fff'; x.font = font(400, 26); x.textAlign = 'center';
  x.fillText('Raast · Pakistan’s instant payment system by State Bank of Pakistan', W / 2, H - 45);

  return c.toDataURL('image/png');
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>(res => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });
}

function roundRect(x: CanvasRenderingContext2D, l: number, t: number, w: number, h: number, r: number) {
  x.beginPath();
  x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r);
  x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath();
}

function wrap(x: CanvasRenderingContext2D, text: string, max: number) {
  const out: string[] = []; let line = '';
  for (const w of text.split(' ')) {
    const t = line ? line + ' ' + w : w;
    if (x.measureText(t).width > max && line) { out.push(line); line = w; } else line = t;
  }
  return [...out, line];
}

/** The bank emblem from the login screen, at the 40 × 44 grid it is drawn on. */
function drawEmblem(x: CanvasRenderingContext2D, l: number, t: number, s: number) {
  x.save(); x.translate(l, t); x.scale(s, s);
  x.lineWidth = 3.2; x.lineJoin = 'round'; x.lineCap = 'round';
  x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(4, 15); x.lineTo(20, 4); x.lineTo(36, 15); x.lineTo(36, 40); x.lineTo(4, 40); x.closePath(); x.stroke();
  x.strokeStyle = GOLD;
  x.beginPath(); x.moveTo(4, 25); x.lineTo(20, 15); x.lineTo(36, 25); x.stroke();
  x.beginPath(); x.moveTo(4, 35); x.lineTo(20, 25); x.lineTo(36, 35); x.stroke();
  x.restore();
}
