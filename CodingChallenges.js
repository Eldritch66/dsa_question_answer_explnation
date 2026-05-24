function sameFrequency(freq1, freq2) {
  if (freq1.length !== freq2.length) {
    return false;
  }
  let freqOne = {};
  let freqTwo = {};

  //   console.log(freq1.length);
  //   console.log(freq2.length);

  for (let val of freq1.toString()) {
    freqOne[val] = (freqOne[val] || 0) + 1;
  }
  for (let val of freq2.toString()) {
    freqTwo[val] = (freqTwo[val] || 0) + 1;
  }
  for (let key in freqOne) {
    if (freqTwo[key] !== freqOne[key]) {
      return false;
    }
  }
  return true;
}

// console.log(sameFrequency(182, 281)); // true
// console.log(sameFrequency(34, 14)); // false
// console.log(sameFrequency(3589578, 5879385)); // true
// console.log(sameFrequency(22, 222)); // false
function areThereDuplicates(...args) {
  args.sort();

  let start = 0;
  let next = 1;

  while (next < args.length) {
    if (args[start] === args[next]) {
      return true;
    }

    start++;
    next++;
  }

  return false;
}

// console.log(areThereDuplicates(1, 2, 3)); // false
// console.log(areThereDuplicates(1, 2, 2)); // true
// console.log(areThereDuplicates("a", "b", "c", "a")); // true

// Frequency Counter - constructNote
// Write a function called constructNote, which accepts two strings, a message and some letters. The function should return true if the message can be built with the letters that you are given, or it should return false.

// Assume that there are only lowercase letters and no space or special characters in both the message and the letters.

// Bonus Constraints:

// If M is the length of message and N is the length of letters:

// Time Complexity: O(M+N)

// Space Complexity: O(N)

// Examples:

function constructNote(message, letter) {
  if (letter.length < 0) {
    return false;
  }

  let msg = {};
  let ltr = {};

  for (let val of message) {
    msg[val] = (msg[val] || 0) + 1;
  }
  for (let val of letter) {
    ltr[val] = (ltr[val] || 0) + 1;
  }
  for (let key in msg) {
    if (msg[key] > ltr[key]) {
      return false;
    }
  }

  return true;
}
// console.log(constructNote("aa", "abc")); // false
// console.log(constructNote("abc", "dcba")); // true
// console.log(constructNote("aabbcc", "bcabcaddff")); // true

function findAllDuplicates(array) {
  // add whatever parameters you deem necessary - good luck!
  if (array.length === 0) {
    return [];
  }

  let obj = {};
  let result = [];

  for (let val of array) {
    obj[val] = (obj[val] || 0) + 1;
    // if (obj[val] > 1) return obj[val];
  }
  for (let key in obj) {
    if (obj[key] > 1) {
      result.push(Number(key));
    }
  }
  return result;
}
console.log(findAllDuplicates([4, 3, 2, 7, 8, 2, 3, 1])); // array with 2 and 3
console.log(findAllDuplicates([4, 3, 2, 1, 0])); // []
console.log(findAllDuplicates([4, 3, 2, 1, 0, 1, 2, 3])); // array with 3, 2, and 1
