const UNIT_NS: Record<string, number> = {
  ns: 1,
  us: 1000,
  µs: 1000,
  ms: 1_000_000,
  s: 1_000_000_000,
  m: 60_000_000_000,
  h: 3_600_000_000_000,
  d: 86_400_000_000_000
};

export function ms(ns: number): string {
  const neg = ns < 0;
  if (neg) ns = -ns;

  let out: string;

  if (ns < 1000) out = ns + 'ns';
  else if (ns < 1_000_000) out = (ns / 1000).toFixed(ns % 1000? 1 : 0) + 'µs';
  else if (ns < 1_000_000_000) out = (ns / 1_000_000).toFixed(ns % 1_000_000? 2 : 0) + 'ms';
  else if (ns < 60_000_000_000) {
    const s = ns / 1_000_000_000;
    out = s.toFixed(s % 1? 2 : 0) + 's';
  } else if (ns < 3_600_000_000_000) {
    const m = (ns / 60_000_000_000) | 0;
    const s = ((ns % 60_000_000_000) / 1_000_000_000) | 0;
    out = s? `${m}m ${s}s` : `${m}m`;
  } else if (ns < 86_400_000_000_000) {
    const h = (ns / 3_600_000_000_000) | 0;
    const m = ((ns % 3_600_000_000_000) / 60_000_000_000) | 0;
    out = m? `${h}h ${m}m` : `${h}h`;
  } else {
    const d = (ns / 86_400_000_000_000) | 0;
    const h = ((ns % 86_400_000_000_000) / 3_600_000_000_000) | 0;
    out = h? `${d}d ${h}h` : `${d}d`;
  }

  return neg? '-' + out : out;
}

export function msCompact(ns: number): string {
  const neg = ns < 0;
  if (neg) ns = -ns;

  let out: string;
  if (ns < 1000) out = ns + 'ns';
  else if (ns < 1e6) out = (ns / 1000).toFixed(1) + 'µs';
  else if (ns < 1e9) out = (ns / 1e6).toFixed(2) + 'ms';
  else if (ns < 6e10) out = (ns / 1e9).toFixed(2) + 's';
  else if (ns < 3.6e12) out = (ns / 6e10).toFixed(1) + 'm';
  else if (ns < 8.64e13) out = (ns / 3.6e12).toFixed(1) + 'h';
  else out = (ns / 8.64e13).toFixed(1) + 'd';

  return neg? '-' + out : out;
}

export function parse(str: string): number {
  if (typeof str!== 'string' ||!str) return NaN;

  let total = 0;
  let num = '';

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if ((char >= '0' && char <= '9') || char === '.') {
      num += char;
    } else {
      // Parse unit
      let unit = char;
      if (i + 1 < str.length && str[i + 1] >= 'a' && str[i + 1] <= 'z') {
        unit += str[++i];
      }

      const val = parseFloat(num);
      if (isNaN(val) ||!UNIT_NS[unit]) return NaN;

      total += val * UNIT_NS[unit];
      num = '';
    }
  }

  return total;
}

export default ms;