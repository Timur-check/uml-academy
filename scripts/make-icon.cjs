/* ============================================================
   Генератор фирменной иконки UML Академии (assets/icon.ico)
   Рисует 256x256 с 8-кратным суперсэмплингом -> гладкий 32x32 ICO.
   Запуск:  node scripts/make-icon.cjs
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const S = 32;          // итоговый размер
const SS = 8;          // суперсэмплинг
const BIG = S * SS;    // 256

// Округлённый прямоугольник: точка внутри?
function inRR(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.max(x0 + r, Math.min(x, x1 - r));
  const cy = Math.max(y0 + r, Math.min(y, y1 - r));
  const dx = x - cx, dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

// «Толстый контур» округлённого прямоугольника шириной w
function strokeRR(x, y, x0, y0, x1, y1, r, w) {
  const h = w / 2;
  return inRR(x, y, x0, y0, x1, y1, r) &&
         !inRR(x, y, x0 + h, y0 + h, x1 - h, y1 - h, Math.max(0, r - h));
}

// Горизонтальная жирная линия
function hLine(x, y, xa, xb, yy, w) {
  return y >= yy - w / 2 && y <= yy + w / 2 && x >= xa && x <= xb;
}

const lerp = (a, b, t) => a + (b - a) * t;

const pixels = Buffer.alloc(S * S * 4); // BGRA, строки сверху вниз (потом развернём)

for (let py = 0; py < S; py++) {
  for (let px = 0; px < S; px++) {
    let r = 0, g = 0, b = 0, cov = 0;
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        const x = px * SS + sx + 0.5;
        const y = py * SS + sy + 0.5;
        // фон: скруглённый квадрат с диагональным градиентом индиго -> циан
        if (!inRR(x, y, 6, 6, BIG - 6, BIG - 6, 52)) continue;
        cov++;
        const t = (x + y) / (2 * BIG);
        let cr = lerp(0x6d, 0x22, t); // 109 -> 34
        let cg = lerp(0x7c, 0xd3, t); // 124 -> 211
        let cb = lerp(0xff, 0xee, t); // 255 -> 238
        // белый логотип: рамка «класса» с двумя разделителями
        if (strokeRR(x, y, 66, 52, 190, 204, 20, 13) ||
            hLine(x, y, 66, 190, 100, 13) ||
            hLine(x, y, 66, 190, 148, 13)) {
          cr = cg = cb = 255;
        }
        r += cr; g += cg; b += cb;
      }
    }
    const i = (py * S + px) * 4;
    if (cov > 0) {
      const a = cov / (SS * SS);
      pixels[i]     = Math.round(b / cov);
      pixels[i + 1] = Math.round(g / cov);
      pixels[i + 2] = Math.round(r / cov);
      pixels[i + 3] = Math.round(a * 255);
    }
  }
}

// ICO: заголовок + запись + BITMAPINFOHEADER + XOR (BGRA снизу вверх) + AND-маска
const xorSize = S * S * 4;
const andSize = 4 * S; // маска: 4 байта на строку (32 бита) × S строк
const bmpSize = 40 + xorSize + andSize;

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);  // reserved
header.writeUInt16LE(1, 2);  // тип: иконка
header.writeUInt16LE(1, 4);  // одна картинка

const entry = Buffer.alloc(16);
entry[0] = S; entry[1] = S; // размеры (0 = 256)
entry.writeUInt16LE(1, 4);  // planes
entry.writeUInt16LE(32, 6); // бит на пиксель
entry.writeUInt32LE(bmpSize, 8);
entry.writeUInt32LE(22, 12); // смещение данных

const dib = Buffer.alloc(40);
dib.writeUInt32LE(40, 0);
dib.writeInt32LE(S, 4);
dib.writeInt32LE(S * 2, 8);  // высота XOR + AND
dib.writeUInt16LE(1, 12);
dib.writeUInt16LE(32, 14);
dib.writeUInt32LE(xorSize + andSize, 20);

const xor = Buffer.alloc(xorSize);
for (let row = 0; row < S; row++) {
  const src = row * S * 4;
  const dst = (S - 1 - row) * S * 4; // переворот по вертикали
  pixels.copy(xor, dst, src, src + S * 4);
}
const and = Buffer.alloc(andSize); // нули: альфа берётся из XOR

const out = Buffer.concat([header, entry, dib, xor, and]);
const dir = path.join(__dirname, '..', 'assets');
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, 'icon.ico');
fs.writeFileSync(file, out);
console.log('OK:', file, out.length, 'байт');
