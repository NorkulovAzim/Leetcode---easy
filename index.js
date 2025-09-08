//1//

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

//2//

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

//3//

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

//4//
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

//5//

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

//6//
// /**
//  * @param {ListNode} list1
//  * @param {ListNode} list2
//  * @return {ListNode}
//  */
// var mergeTwoLists = function (list1, list2) {
//   let dummy = new ListNode(0);
//   let current = dummy;

//   while (list1 !== null && list2 !== null) {
//     if (list1.val <= list2.val) {
//       current.next = list1;
//       list1 = list1.next;
//     } else {
//       current.next = list2;
//       list2 = list2.next;
//     }
//     current = current.next;
//   }

//   if (list1 !== null) {
//     current.next = list1;
//   } else {
//     current.next = list2;
//   }

//   return dummy.next;
// };
// console.log(mergeTwoLists([1, 2, 4], [1, 3, 4]));

//7//
// /**
//  * @param {number[]} nums
//  * @param {number} val
//  * @return {number}
//  */
// var removeElement = function (nums, val) {
//   let k = 0;

//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] !== val) {
//       nums[k] = nums[i];
//       k++;
//     }
//   }

//   return k;
// };

//8//
// /**
//  * @param {string} s
//  * @return {string}
//  */
// var reverseWords = function (s) {
//   let words = s.split(" ");
//   let reversedWords = words.map((word) => word.split("").reverse().join(""));
//   return reversedWords.join(" ");
// };

//9//
// /**
//  * @param {string[]} words
//  * @return {string[]}
//  */
// var commonChars = function (words) {
//   let common = words[0].split("");

//   for (let i = 1; i < words.length; i++) {
//     let word = words[i].split("");
//     common = common.filter((char) => {
//       let index = word.indexOf(char);
//       if (index !== -1) {
//         word.splice(index, 1);
//         return true;
//       }
//       return false;
//     });
//   }

//   return common;
// };

//10//
// function largestOddNumber(num) {
//   for (let i = num.length - 1; i >= 0; i--) {
//     let digit = num[i];

//     if (digit % 2 === 1) {
//       return num.substring(0, i + 1);
//     }
//   }

//   return "";
// }
