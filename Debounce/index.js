function debounce(func, wait) {
  let timeout;
  return function () {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(), wait);
  };
}

let i = 0;

function increment() {
  i++;
}

const debouncedIncrement = debounce(increment, 1000);

debouncedIncrement();
debouncedIncrement();

console.log(i); // What is the value of i here?

setTimeout(() => {
  console.log(i); // What is the value of i here?
}, 3000);

// After 1 second, i will be 1 because the increment function will be called after the debounce period.
// Initially, i is 0, and after the debounce delay of 1000 milliseconds, increment() is executed, increasing i to 1.
