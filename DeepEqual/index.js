function deepEqual(valueA, valueB) {
  if (valueA === valueB) {
    return true;
  } else if (
    Array.isArray(valueA) &&
    Array.isArray(valueB) &&
    valueA.length === valueB.length
  ) {
    for (let i = 0; i < valueA.length; i++) {
      if (!deepEqual(valueA[i], valueB[i])) return false;
    }
    return true;
  } else if (
    Object.prototype.toString.call(valueA) === '[object Object]' &&
    Object.prototype.toString.call(valueB) === '[object Object]'
  ) {
    const keysA = Object.keys(valueA);
    const keysB = Object.keys(valueB);
    if (keysA.length !== keysB.length) return false;
    for (let key of keysA) {
      if (!deepEqual(valueA[key], valueB[key])) return false;
    }
    return true;
  } else {
    return false;
  }
}

module.exports = deepEqual;

// Example usage:
const obj1 = { a: 1, b: { c: 2, d: [3, 4] } };
const obj2 = { a: 1, b: { c: 2, d: [3, 4] } };
console.log(deepEqual(obj1, obj2)); // true
const obj3 = { a: 1, b: { c: 2, d: [3, 5] } };
const obj4 = { a: 1, b: { c: 2, d: ['3', '5'] } };

console.log(deepEqual(obj3, obj4)); // false
console.log(String([1, 2, 3]));
console.log(String([1, 2, 3]));

//Example with null and undefined in objects and arrays
const arr1 = [1, 2, null, 4];
const arr2 = [1, 2, undefined, 4];
console.log(deepEqual(arr1, arr2)); // false
console.log(deepEqual(null, undefined)); // false
console.log(deepEqual(null, null)); // true
console.log(deepEqual(undefined, undefined)); // true
console.log(deepEqual({ a: null }, { a: undefined })); // false
console.log(deepEqual({ a: null }, { a: null }));
console.log(deepEqual({ a: undefined }, { a: undefined })); // true
console.log(deepEqual({ a: null }, { a: undefined }));
