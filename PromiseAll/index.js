// Implement Promis.All

/*
Promise.all takes an array of promises and returns a new promise that resolves when all of the input promises have resolved, or rejects if any of the input promises reject. The resolved value is an array of the resolved values from the input promises, in the same order as the input array.

Implement a function promiseAll that accepts an array of promises and returns a new promise that behaves like Promise.all.
Check for edge cases such as an empty array of promises.

*/
// Optimal Solution
//
function promiseAll(promises) {
  if (promises.length === 0) {
    return Promise.resolve([]);
  }
  return new Promise((resolve, reject) => {
    let results = [];
    let completedPromises = 0;
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = value;
          completedPromises += 1;
          if (completedPromises === promises.length) {
            resolve(results);
          }
        })
        .catch((error) => {
          reject(error);
        });
    });
  });
}
