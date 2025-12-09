/*A memoize function is a higher-order function that takes in a function and returns a memoized version of it. The memoized function caches the results of expensive function calls and returns the cached result when it receives the same inputs again. This can significantly improve the performance of functions that involve complex processing / significant latency and are called with the same arguments repeatedly.

Implement a function memoize(func) that takes in a function parameter func and returns a memoized version of the function. You may assume that func only accepts a string or number as its only argument. Can access `this` and  differentiates strings and numbers*/
function memoize(func) {
  const cache = new Map();
  return function (arg) {
    const key = typeof arg + ':' + arg; // Create a unique key based on type and value
    if (cache.has(key)) {
      return cache.get(key); // Return cached result if it exists
    }
    const result = func.call(this, arg); // Call the original function with the correct context
    cache.set(key, result); // Cache the result
    return result;
  };
}

module.exports = memoize;

function mul(x) {
  return this.age * x;
}

const person = {
  age: 42,
  mul: memoize(mul),
};
//Explaation: The mul function multiplies the age property of the person object by the argument x. The memoized version of mul is created using the memoize function, which caches results based on the input argument and the context (this).

console.log(person.mul(2)); // 84
console.log(person.mul(2)); // 84 (cached result

// Example usage:
const memoizedFunction = memoize(function (x) {
  console.log('Computing...');
  return x * 2;
});
console.log(memoizedFunction(5)); // Computing... 10
console.log(memoizedFunction(5)); // 10 (cached result)
console.log(memoizedFunction('5')); // Computing... '55'
console.log(memoizedFunction('5')); // '55' (cached result)
