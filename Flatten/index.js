//Flatten an array of nested arrays into a single array

array1 = [1, 2, 3];
array2 = [4, 5, 6];

console.log(array1.concat(array2)); // [1, 2, 3, 4, 5, 6]

function flatten(value) {
  let flatArr = [];
  console.log(value);
  value.forEach((val) => {
    if (Array.isArray(val)) {
      const temp = flatten(val);
      console.log('concat');
      console.log(flatArr.concat(temp));
      flatArr = flatArr.concat(temp);
    } else {
      flatArr.push(val);
    }
  });

  console.log('result');
  console.log(flatArr);

  return flatArr;

  throw 'Not implemented!';
}

console.log(flatten([1, [2, 3]]));
