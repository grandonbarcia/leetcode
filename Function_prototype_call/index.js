function showProfileMessage(message) {
  console.log(message, this.name);
}
const obj = {
  name: 'Ankur Anand',
};
showProfileMessage.call(obj, 'welcome ');
// Output: welcome Ankur Anand

Function.prototype.myCall = function (thisArg, ...argArray) {
  thisArg = thisArg || globalThis;
  thisArg.fn = this;
  const result = thisArg.fn(...argArray);
  delete thisArg.fn;
  return result;
};
showProfileMessage.myCall(obj, 'hello ');
// Output: hello Ankur Anand
