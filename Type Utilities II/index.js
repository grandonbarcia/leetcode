export function isArray(value) {
  return Object.prototype.toString.call(value) === '[object Array]'
    ? true
    : false;
  throw 'Not implemented!';
}

isArray([1, 2, 3]); // true
isArray('hello'); // false

export function isFunction(value) {
  return typeof value === 'function' ? true : false;
  throw 'Not implemented!';
}

export function isPlainObject(value) {
  return Object.prototype.toString.call(value) === '[object Object]'
    ? true
    : false;
}

console.log(isFunction(function () {})); // true
console.log(isFunction(123)); // false
