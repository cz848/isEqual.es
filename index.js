/*!
 * Check if two parameters are equal
 * Author: Tyler.Chao
 * github: https://github.com/cz848/isEqual.es
 */

/**
 * @param  a  {Any}  The first parameter to compare
 * @param  b  {Any}  The second parameter to compare
 * @return {Boolean}  Returns true if they're equal
 */

const isObject = o => o !== null && (typeof o === 'object' || typeof o === 'function');

const getType = o => toString.call(o).slice(8, -1).toLowerCase();

const getBytes = (o, type) => (type === 'dataview'
  ? new Uint8Array(o.buffer, o.byteOffset, o.byteLength)
  : new Uint8Array(o));

const equalBytes = (x, y) => {
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
  return true;
};

export default function isEqual(a, b) {
  // If someone are not object or function, use Object.is
  if (!isObject(a) || !isObject(b)) return Object.is(a, b);
  // All callable values (including async/generator functions) are only equal by reference
  if (typeof a === 'function' || typeof b === 'function') return a === b;
  // If the two objects are not the same constructor, return false
  if (a.constructor !== b.constructor) return false;
  // Get the value type
  const type = getType(a);
  if (type !== getType(b)) return false;

  switch (type) {
    case 'array':
      for (let i = 0; i < a.length; i++) if (!isEqual(a[i], b[i])) return false;
      return a.length === b.length;
    case 'arraybuffer':
    case 'sharedarraybuffer':
    case 'dataview':
      // ArrayBuffers have no length; DataViews are windows into a larger buffer
      if (a.byteLength !== b.byteLength) return false;
      return equalBytes(getBytes(a, type), getBytes(b, type));
    case 'set':
    case 'map':
      return a.size === b.size
        && [...a.entries()].every(([key, value]) => b.has(key) && (type !== 'map' || isEqual(value, b.get(key))));
    default: {
      // Objects without prototype (Object.create(null)) have no valueOf/toString
      if (typeof a.valueOf === 'function' && typeof b.valueOf === 'function'
        && a.valueOf !== Object.prototype.valueOf) return Object.is(a.valueOf(), b.valueOf());
      if (typeof a.toString === 'function' && typeof b.toString === 'function'
        && a.toString !== Object.prototype.toString) return a.toString() === b.toString();

      // Compare other object
      const keys = Object.keys(a);
      return keys.length === Object.keys(b).length
        && keys.every(key => hasOwnProperty.call(b, key) && isEqual(a[key], b[key]));
    }
  }
}
