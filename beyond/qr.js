// Minimal ISO/IEC 18004 QR Code encoder (Byte mode, EC Level M, Versions 1–6).
// Zero external dependencies or network requests.

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();

const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

function polyMul(p, q) {
  const r = new Uint8Array(p.length + q.length - 1);
  for (let i = 0; i < p.length; i++)
    for (let j = 0; j < q.length; j++) r[i + j] ^= gfMul(p[i], q[j]);
  return r;
}

function rsGenerator(degree) {
  let g = new Uint8Array([1]);
  for (let i = 0; i < degree; i++)
    g = polyMul(g, new Uint8Array([1, EXP[i]]));
  return g;
}

function rsRemainder(data, ecLen) {
  const gen = rsGenerator(ecLen);
  const res = new Uint8Array(data.length + ecLen);
  res.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef) for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
  }
  return res.slice(data.length);
}

// Version specs for Error Correction Level M: [totalCodewords, ecPerBlock, blocks, alignCoords]
const SPECS_M = {
  1: [26, 10, 1, []],
  2: [44, 16, 1, [6, 18]],
  3: [70, 26, 1, [6, 22]],
  4: [100, 18, 2, [6, 26]],
  5: [134, 24, 2, [6, 30]],
  6: [172, 16, 4, [6, 34]],
};

// Format info bits (EC level M = 00) precomputed with BCH + mask 101010000010010 for masks 0..7
const FORMAT_BITS_M = [
  0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0,
];

function chooseVersion(byteLen) {
  for (let v = 1; v <= 6; v++) {
    const [total, ec, blocks] = SPECS_M[v];
    const dataCw = total - ec * blocks;
    // 4-bit mode + 8-bit length + 8*byteLen + up to 4-bit terminator
    const capacity = dataCw - 2;
    if (byteLen <= capacity) return v;
  }
  throw new Error("QR payload too long for versions 1-6");
}

function encodeData(bytes, version) {
  const [total, ecPerBlock, blocks] = SPECS_M[version];
  const dataCw = total - ecPerBlock * blocks;
  const bits = [];
  const push = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  push(0b0100, 4); // byte mode
  push(bytes.length, 8);
  for (const b of bytes) push(b, 8);
  const maxBits = dataCw * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const cw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    cw.push(val);
  }
  const pad = [0xec, 0x11];
  for (let i = 0; cw.length < dataCw; i++) cw.push(pad[i % 2]);

  // Split into equal blocks (true for all V1..V6 Level M!)
  const blockSize = dataCw / blocks;
  const dataBlocks = [];
  const ecBlocks = [];
  for (let b = 0; b < blocks; b++) {
    const slice = Uint8Array.from(cw.slice(b * blockSize, (b + 1) * blockSize));
    dataBlocks.push(slice);
    ecBlocks.push(rsRemainder(slice, ecPerBlock));
  }
  const out = [];
  for (let i = 0; i < blockSize; i++)
    for (const blk of dataBlocks) out.push(blk[i]);
  for (let i = 0; i < ecPerBlock; i++)
    for (const blk of ecBlocks) out.push(blk[i]);
  return out;
}

function makeMatrix(size) {
  return Array.from({ length: size }, () => new Int8Array(size).fill(-1));
}

function drawFinder(m, reserved, r, c) {
  const n = m.length;
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const rr = r + dr,
        cc = c + dc;
      if (rr < 0 || cc < 0 || rr >= n || cc >= n) continue;
      const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      const dark =
        inBox &&
        (dr === 0 ||
          dr === 6 ||
          dc === 0 ||
          dc === 6 ||
          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
      m[rr][cc] = dark ? 1 : 0;
      reserved[rr][cc] = 1;
    }
  }
}

function drawAlignment(m, reserved, r, c) {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      m[r + dr][c + dc] = dark ? 1 : 0;
      reserved[r + dr][c + dc] = 1;
    }
  }
}

function placeFormat(m, mask) {
  const n = m.length;
  const f = FORMAT_BITS_M[mask];
  // First copy around top-left finder (bit 14 = MSB at (8,0) .. bit 0 = LSB at (0,8))
  for (let i = 0; i <= 5; i++) m[8][i] = (f >> (14 - i)) & 1;
  m[8][7] = (f >> 8) & 1;
  m[8][8] = (f >> 7) & 1;
  m[7][8] = (f >> 6) & 1;
  for (let i = 0; i <= 5; i++) m[5 - i][8] = (f >> (5 - i)) & 1;

  // Second copy: bottom-left vertical (bits 14..8) and top-right horizontal (bits 7..0)
  for (let i = 0; i <= 6; i++) m[n - 1 - i][8] = (f >> (14 - i)) & 1;
  for (let i = 0; i <= 7; i++) m[8][n - 8 + i] = (f >> (7 - i)) & 1;
  // Dark module (always 1)
  m[n - 8][8] = 1;
}

const maskFn = (mask, r, c) => {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
};

function penalty(m) {
  const n = m.length;
  let score = 0;
  for (let r = 0; r < n; r++) {
    let run = 1;
    for (let c = 1; c < n; c++) {
      if (m[r][c] === m[r][c - 1]) {
        run++;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else run = 1;
    }
  }
  for (let c = 0; c < n; c++) {
    let run = 1;
    for (let r = 1; r < n; r++) {
      if (m[r][c] === m[r - 1][c]) {
        run++;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else run = 1;
    }
  }
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1])
        score += 3;
    }
  }
  return score;
}

export function encodeQr(text) {
  const bytes = new TextEncoder().encode(text);
  const version = chooseVersion(bytes.length);
  const size = 17 + 4 * version;
  const [, , , align] = SPECS_M[version];
  const base = makeMatrix(size);
  const reserved = makeMatrix(size);

  drawFinder(base, reserved, 0, 0);
  drawFinder(base, reserved, 0, size - 7);
  drawFinder(base, reserved, size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    base[6][i] = i % 2 === 0 ? 1 : 0;
    base[i][6] = i % 2 === 0 ? 1 : 0;
    reserved[6][i] = 1;
    reserved[i][6] = 1;
  }

  for (const r of align) {
    for (const c of align) {
      if (reserved[r][c] === 1) continue;
      drawAlignment(base, reserved, r, c);
    }
  }

  // Reserve format info + dark module
  for (let i = 0; i <= 8; i++) {
    reserved[8][i] = 1;
    reserved[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = 1;
    reserved[size - 1 - i][8] = 1;
  }
  base[4 * version + 9][8] = 1;
  reserved[4 * version + 9][8] = 1;

  // Place data bits in zig-zag order
  const codewords = encodeData(bytes, version);
  const bits = [];
  for (const cw of codewords)
    for (let i = 7; i >= 0; i--) bits.push((cw >> i) & 1);
  let idx = 0;
  let up = true;
  for (let c = size - 1; c > 0; c -= 2) {
    if (c === 6) c--;
    for (let step = 0; step < size; step++) {
      const r = up ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const cc = c - dc;
        if (reserved[r][cc] === 1) continue;
        base[r][cc] = idx < bits.length ? bits[idx++] : 0;
      }
    }
    up = !up;
  }

  let best = null,
    bestScore = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const m = base.map((row) => Int8Array.from(row));
    for (let r = 0; r < size; r++)
      for (let c = 0; c < size; c++)
        if (reserved[r][c] !== 1 && maskFn(mask, r, c)) m[r][c] ^= 1;
    placeFormat(m, mask);
    const sc = penalty(m);
    if (sc < bestScore) {
      bestScore = sc;
      best = m;
    }
  }
  return best;
}
