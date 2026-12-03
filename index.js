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

const getType = o => toString.call(o).replace(/\[object (.+)\]/, '$1').toLowerCase();

export default function isEqual(a, b) {
  // If someone are not object or function, use Object.is
  if (!isObject(a) || !isObject(b)) return Object.is(a, b);
  // If the two objects are not the same constructor, return false
  if (a.constructor !== b.constructor) return false;
  // Get the value type
  const type = getType(a);
  if (type !== getType(b)) return false;

  let keys;

  switch (type) {
    case 'array':
    case 'arraybuffer':
    case 'sharedarraybuffer': {
      // ArrayBuffers have no length or every, view their bytes as an Uint8Array
      const x = type === 'array' ? a : new Uint8Array(a);
      const y = type === 'array' ? b : new Uint8Array(b);
      const eq = type === 'array' ? isEqual : Object.is;
      for (let i = 0; i < x.length; i++) if (!eq(x[i], y[i])) return false;
      return x.length === y.length;
    }
    case 'set':
    case 'map':
      return a.size === b.size
        && [...a.entries()].every(([key, value]) => b.has(key) && (type !== 'map' || isEqual(value, b.get(key))));
    // case 'regexp':
    //   return a.source === b.source && a.flags === b.flags;
    default:
      if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
      if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();

      // Compare other object
      keys = Object.keys(a);
      return keys.length === Object.keys(b).length
        && keys.every(key => hasOwnProperty.call(b, key) && isEqual(a[key], b[key]));
  }
}
