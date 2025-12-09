const nums = [3, 3, 3, 2, 1, 1, 5, 6, 4];
const k = 2;

let topKFrequent = function (nums, k) {
  const frequencyMap = new Map();
  for (const num of nums) {
    frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
  }
  const frequencyArray = Array.from(frequencyMap.entries());
  frequencyArray.sort((a, b) => b[1] - a[1]);
  const result = [];
  for (let i = 0; i < k; i++) {
    result.push(frequencyArray[i][0]);
  }
  return result;
};

console.log(topKFrequent(nums, k));
