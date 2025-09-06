// var lengthOfLastWord = function (s) {
//   let trimmed = s.trim();
//   let words = trimmed.split(" ");
//   return words[words.length - 1].length;
// };

// lengthOfLastWord("Hello World");
// console.log(lengthOfLastWord("Hello World"));

// var plusOne = function (digits) {
//   for (let i = digits.length - 1; i >= 0; i--) {
//     if (digits[i] < 9) {
//       digits[i]++;
//       return digits;
//     }
//     digits[i] = 0;
//   }
// };

// plusOne([1, 2, 3]);
// console.log(plusOne([1, 2, 3]));

// /**
//  * @param {number} x
//  * @return {number}
//  */
// var mySqrt = function (x) {
//   let a = Math.sqrt(x);
//   return Math.floor(a);
// };
// mySqrt(8);
// console.log(mySqrt(8));
// mySqrt(4);
// console.log(mySqrt(4));

// var addStrings = function (num1, num2) {
//   const a = num1;
//   const b = num2;
//   const result = Number(a) + Number(b);
//   console.log(result);
//   return result.toString();
// };

// addStrings("", "");

// /**
//  * @param {number} num
//  * @return {number}
//  */
// var addDigits = function (num) {
//   let number1 = Math.floor(num / 10);
//   let number2 = num % 10;
//   let sum = number1 + number2;
//   return sum < 10 ? sum : addDigits(sum);
// };
// addDigits(38);
// console.log(addDigits(38));

// /**
//  * @param {number[]} nums
//  * @return {number[]}
//  */
// var sortedSquares = function (nums) {
//   let result = nums.map((num) => num * num);
//   return result.sort((a, b) => a - b);
// };
// sortedSquares([-4, -1, 0, 3, 10]);
// console.log(sortedSquares([-4, -1, 0, 3, 10]));

// /**
//  * @param {number[]} arr
//  * @return {boolean}
//  */
// var threeConsecutiveOdds = function (arr) {
//   for (let i = 0; i < arr.length - 2; i++) {
//     if (arr[i] % 2 !== 0 && arr[i + 1] % 2 !== 0 && arr[i + 2] % 2 !== 0) {
//       return true;
//     }
//   }
//   return false;
// };

// threeConsecutiveOdds([2, 6, 4, 1]);
// console.log(threeConsecutiveOdds([2, 6, 4, 1]));

// /**
//  * @param {string[]} words
//  * @param {character} x
//  * @return {number[]}
//  */
// var findWordsContaining = function (words, x) {
//   let result = [];

//   for (let i = 0; i < words.length; i++) {
//     if (words[i].includes(x)) {
//       result.push(i);
//     }
//   }

//   return result;
// };

// findWordsContaining(["hello", "world", "leetcode"], "w");
// console.log(findWordsContaining(["hello", "world", "leetcode"], "w"));
