import React, { useMemo } from 'react';
import { Download, Printer, Clock } from 'lucide-react';
import { BankLogo } from './LoginView';
import { RaastQRData, buildPayload, qrMatrix, formatPKR, formatTime, instructions } from './raastQR';
import { renderCardPNG } from './raastQRExport';

export function RaastQRCard({ data }: { data: RaastQRData }) {
  const payload = useMemo(() => buildPayload(data), [data]);
  const path = useMemo(() => qrPath(payload), [payload]);
  const dynamic = data.type === 'dynamic';

  return (
    <div className="rq">
      <div className="rq-card" id="raast-qr-card">
        <header className="rq-head">
          <div className="rq-bank"><span className="rq-logo"><BankLogo /></span><span>Bank AL Habib</span></div>
          <span className="rq-type">{dynamic ? 'Dynamic QR' : 'Static QR'}</span>
          <h2>Pay with Raast</h2>
        </header>

        <div className="rq-body">
          <div className="rq-merchant">
            <b>{data.merchantName}</b>
            <span>{data.businessName}</span>
          </div>

          <div className="rq-code">
            <svg viewBox={`0 0 ${path.box} ${path.box}`} shapeRendering="crispEdges" role="img" aria-label="Raast payment QR code">
              <rect width={path.box} height={path.box} fill="#fff" />
              <path d={path.d} fill="#062a17" />
            </svg>
          </div>

          {dynamic && data.amount ? (
            <div className="rq-amount">
              <strong>{formatPKR(data.amount)}</strong>
              {data.expiresAt && <span><Clock size={13} /> Valid until {formatTime(data.expiresAt)}</span>}
            </div>
          ) : (
            <div className="rq-any">Any amount · entered by the customer</div>
          )}

          <dl className="rq-ids">
            <div><dt>MID</dt><dd>{data.mid}</dd></div>
            <div><dt>TID</dt><dd>{data.tid}</dd></div>
            {data.reference && <div><dt>Ref</dt><dd>{data.reference}</dd></div>}
          </dl>

          <ol className="rq-steps">
            {instructions(data.type).map(s => <li key={s}>{s}</li>)}
          </ol>
        </div>

        <footer className="rq-foot">Raast · Pakistan’s instant payment system by State Bank of Pakistan</footer>
      </div>

      <div className="rq-actions">
        <button type="button" onClick={() => downloadRaastQR(data)}><Download size={16} /> Download PNG</button>
        <button type="button" className="rq-ghost" onClick={() => print(data)}><Printer size={16} /> Print</button>
      </div>
    </div>
  );
}

/** One SVG path for the dark modules, with a 4-module white quiet zone round it. */
function qrPath(payload: string) {
  const { size, on } = qrMatrix(payload);
  const q = 4;
  let d = '';
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (on(r, c)) d += `M${c + q} ${r + q}h1v1h-1z`;
  return { d, box: size + q * 2 };
}

export async function downloadRaastQR(data: RaastQRData) {
  const url = await renderCardPNG(data);
  const a = document.createElement('a');
  a.href = url;
  a.download = `raast-${data.type}-qr-${data.tid}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function print(data: RaastQRData) {
  const url = await renderCardPNG(data);
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(frame);
  const doc = frame.contentDocument!;
  doc.open();
  doc.write(`<!doctype html><html><head><title>Raast QR ${data.tid}</title><style>@page{size:A5 portrait;margin:10mm}html,body{margin:0;height:100%}body{display:flex;align-items:center;justify-content:center}img{max-width:100%;max-height:100%}</style></head><body><img src="${url}"></body></html>`);
  doc.close();
  const img = doc.querySelector('img')!;
  const go = () => { frame.contentWindow!.focus(); frame.contentWindow!.print(); setTimeout(() => frame.remove(), 1000); };
  img.complete ? go() : (img.onload = go);
}
