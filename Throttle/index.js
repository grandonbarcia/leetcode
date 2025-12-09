/*
Throttling is a technique used to control how many times we allow a function to be executed over time. When a JavaScript function is said to be throttled with a wait time of X milliseconds, it can only be invoked at most once every X milliseconds. The callback is invoked immediately and cannot be invoked again for the rest of the wait duration.

Implement a throttle function which accepts a callback function and a wait duration. Calling throttle() returns a function which throttled invocations of the callback function following the behavior described above

*/

function throttle(func, wait) {
  let timeout;
  return function () {
    if (!timeout) {
      timeout = setTimeout(() => {
        func();
        timeout = null;
      }, wait);
    }
  };
}

function throttle(func, wait) {
  let lastCallTime = 0;
  return function () {
    const now = Date.now();
    if (now - lastCallTime >= wait) {
      lastCallTime = now;
      func();
    }
  };
}

let i = 0;
function increment() {
  i++;
  console.log(i);
}
console.log(i);
const throttledIncrement = throttle(increment, 1000);
