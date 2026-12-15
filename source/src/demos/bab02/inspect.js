// Format nilai mirip console.log di Node.js
function q(s) { return `'${s}'`; }
export function inspect(v, nested = false) {
  if (typeof v === 'string') return nested ? q(v) : v;
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (Array.isArray(v)) return v.length ? `[ ${v.map((x) => inspect(x, true)).join(', ')} ]` : '[]';
  if (typeof v === 'function') return `[Function: ${v.name || 'anonymous'}]`;
  if (typeof v === 'object') {
    const keys = Object.keys(v);
    if (!keys.length) return '{}';
    const prefix = v.constructor && v.constructor !== Object ? v.constructor.name + ' ' : '';
    return `${prefix}{ ${keys.map((k) => `${k}: ${inspect(v[k], true)}`).join(', ')} }`;
  }
  return String(v);
}
export const format = (args) => args.map((a) => inspect(a)).join(' ');
