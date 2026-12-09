// Real Code 128B barcode bit-pattern encoder for crisp scannable canvas rendering

const CODE128_PATTERNS: string[] = [
  '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
  '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
  '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
  '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
  '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
  '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
  '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
  '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
  '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
  '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
  '114131', '311141', '411131', '211412', '211214', '211232', '2331112'
];

export function encodeCode128B(input: string): string {
  const sanitized = input.replace(/[^\x20-\x7E]/g, '') || 'DEMO-123';
  const startCodeB = 104;
  let checksum = startCodeB;
  const codes: number[] = [startCodeB];

  for (let i = 0; i < sanitized.length; i++) {
    const val = sanitized.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }

  const checkDigit = checksum % 103;
  codes.push(checkDigit);
  codes.push(106); // Stop symbol

  return codes.map(code => CODE128_PATTERNS[code] || '').join('');
}

export function drawBarcodeToCanvas(
  canvas: HTMLCanvasElement,
  text: string,
  options: { barWidth?: number; barHeight?: number; showText?: boolean; fg?: string; bg?: string } = {}
) {
  const barWidth = options.barWidth ?? 3;
  const barHeight = options.barHeight ?? 100;
  const showText = options.showText ?? true;
  const fg = options.fg ?? '#0f172a';
  const bg = options.bg ?? '#ffffff';

  const sanitized = text.replace(/[^\x20-\x7E]/g, '') || 'DEMO-123';
  const pattern = encodeCode128B(sanitized);

  let totalModules = 0;
  for (const ch of pattern) {
    totalModules += Number(ch);
  }

  const quietZone = barWidth * 10;
  const width = totalModules * barWidth + quietZone * 2;
  const textArea = showText ? 34 : 12;
  const height = barHeight + 24 + textArea;

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  let x = quietZone;
  for (let i = 0; i < pattern.length; i++) {
    const w = Number(pattern[i]) * barWidth;
    if (i % 2 === 0) {
      ctx.fillStyle = fg;
      ctx.fillRect(x, 16, w, barHeight);
    }
    x += w;
  }

  if (showText) {
    ctx.fillStyle = fg;
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(sanitized, width / 2, barHeight + 42);
  }
}
