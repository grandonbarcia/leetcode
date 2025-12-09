/**
 * The term "deep clone" is not formally defined in JavaScript's language specification, but is generally well understood in the community. A deep clone makes a copy of JavaScript value, leading to a completely new value that has no references pointing back to the properties in the original object (if it's an object). Any changes made to the deep-copied object will not affect the original object.

Implement a deepClone function that performs a deep clone operation on JavaScript objects. You can assume the input only contains JSON-serializable values (null, boolean, number, string, Array, Object) and will not contain any other objects like Date, Regex, Map or Set.
**/
// Optimal Solution

function deepCloneOptimalSolution(val) {
  return JSON.parse(JSON.stringify(val));
}

// withouth using JSON methods

function deepCloneWithoutJSON(value) {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  let clone = Array.isArray(value) ? [] : {};
  for (let key in value) {
    if (value.hasOwnProperty(key)) {
      clone[key] = deepCloneWithoutJSON(value[key]);
    }
  }
  return clone;
}

// My Solution
function deepClone(value) {
  if (!value) return value;
  let cloneObj = {};
  let cloneArr = [];
  let clone;
  if (Array.isArray(value)) {
    value.forEach((val) => {
      if (typeof val === 'object') {
        cloneArr.push(deepClone(val));
      }
    });
    return cloneArr;
  } else if (typeof value === 'object') {
    for (let key in value) {
      if (Array.isArray(value[key])) {
        cloneObj[key] = [...deepClone([...value[key]])];
      } else if (typeof value[key] === 'object') {
        cloneObj[key] = deepClone(value[key]);
      } else {
        cloneObj[key] = value[key];
      }
    }
    return cloneObj;
  } else {
    return value;
  }
}

// TEST CASES
const obj1 = {
  a: 1,
  b: 'string',
  c: {
    d: [1, 2, 3],
    e: {
      f: true,
    },
  },
};
const clonedObj1 = deepClone(obj1);
clonedObj1.c.d.push(4);
console.log(obj1.c.d); // Output: [1, 2, 3]
console.log(clonedObj1.c.d); // Output: [1, 2, 3, 4]
const arr1 = [1, 2, { a: 3, b: [4, 5] }];
const clonedArr1 = deepClone(arr1);
clonedArr1[2].b.push(6);
console.log(arr1[2].b); // Output: [4, 5]
console.log(clonedArr1[2].b); // Output: [4, 5, 6]
