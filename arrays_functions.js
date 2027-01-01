// Dummy array from the assignment sample
const sampleArray = [4, 8, 2, 11, 6, 7, 10];

// 1. Anonymous function expression: Find the maximum number in the array
const findMax = function (arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return null;
  }

  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
};

// 2. Arrow function: Calculate the sum of all elements in the array
const calculateSum = (arr) => {
  let sum = 0;
  for (const num of arr) {
    sum += num;
  }
  return sum;
};

// 3. Function declaration: Count the number of odd numbers in the array
function countOddNumbers(arr) {
  let oddCount = 0;
  for (const num of arr) {
    if (num % 2 !== 0) {
      oddCount++;
    }
  }
  return oddCount;
}

// Run operations and print results
const maxNumber = findMax(sampleArray);
const totalSum = calculateSum(sampleArray);
const oddNumbersCount = countOddNumbers(sampleArray);

console.log(`Array: [${sampleArray.join(", ")}]`);
console.log(`Maximum number: ${maxNumber}`);
console.log(`Sum of all elements: ${totalSum}`);
console.log(`Count of odd numbers: ${oddNumbersCount}`);
