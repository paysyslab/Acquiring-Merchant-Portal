import QRCode from 'qrcode';

export type RaastQRData = {
  type: 'static' | 'dynamic';
  merchantName: string;
  businessName: string;
  mid: string;
  tid: string;
  city?: string;
  amount?: number;
  expiresAt?: Date;
  reference?: string;
};

/** EMVCo merchant-presented payload (the format Raast QR follows), ending in a CRC16 checksum. */
export function buildPayload(d: RaastQRData) {
  const tlv = (id: string, v: string) => id + String(v.length).padStart(2, '0') + v;
  const account = tlv('00', 'PK.RAAST') + tlv('01', d.mid) + tlv('02', d.tid);
  const extra =
    (d.reference ? tlv('05', d.reference.slice(0, 25)) : '') +
    tlv('07', d.tid) +
    (d.expiresAt ? tlv('09', formatStamp(d.expiresAt)) : '');
  let p =
    tlv('00', '01') +
    tlv('01', d.type === 'dynamic' ? '12' : '11') +
    tlv('26', account) +
    tlv('52', '5999') +
    tlv('53', '586') +
    (d.type === 'dynamic' && d.amount ? tlv('54', d.amount.toFixed(2)) : '') +
    tlv('58', 'PK') +
    tlv('59', d.merchantName.slice(0, 25)) +
    tlv('60', (d.city || 'KARACHI').slice(0, 15)) +
    tlv('62', extra);
  p += '6304';
  return p + crc16(p);
}

/** The QR as a square grid of modules, quiet zone not included. */
export function qrMatrix(payload: string) {
  const qr = QRCode.create(payload, { errorCorrectionLevel: 'M' });
  const size = qr.modules.size;
  const on = (r: number, c: number) => !!qr.modules.get(r, c);
  return { size, on };
}

function crc16(s: string) {
  let crc = 0xffff;
  for (let i = 0; i < s.length; i++) {
    crc ^= s.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function formatStamp(d: Date) {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}${z(d.getHours())}${z(d.getMinutes())}`;
}

export const formatPKR = (n: number) => 'PKR ' + n.toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatTime = (d: Date) => d.toLocaleTimeString('en-PK', { hour: 'numeric', minute: '2-digit' });

export const instructions = (type: 'static' | 'dynamic') => [
  'Open your bank or wallet app and choose “Scan Raast QR”.',
  'Scan this code and check the merchant name' + (type === 'dynamic' ? ' and amount.' : ', then enter the amount.'),
  'Confirm with your PIN. Payment reaches the merchant instantly.',
];
