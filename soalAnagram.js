function validAnagram(str1, str2) {
  var freqCounterOne = {};
  var freqCounterTwo = {};
  if (str1.length !== str2.length) {
    return false;
  }
  for (let val of str1) {
    freqCounterOne[val] = (freqCounterOne[val] || 0) + 1;
  }
  for (let val of str2) {
    freqCounterTwo[val] = (freqCounterTwo[val] || 0) + 1;
  }
  for (let key in freqCounterOne) {
    if (freqCounterTwo[key] !== freqCounterOne[key]) {
      return false;
    }
  }

  return true;
}

console.log(validAnagram("abc", "caz")); // false
console.log(validAnagram("aaz", "zza")); // false
console.log(validAnagram("anagram", "nagaram")); // true
console.log(validAnagram("rat", "car")); // false) // false

// ========== JAWABAN DARI INSTRUCTOR ============ //
function validAnagramTwo(first, second) {
  if (first.length !== second.length) {
    return false;
  }

  const lookup = {};

  for (let i = 0; i < first.length; i++) {
    let letter = first[i];
    lookup[letter] ? (lookup[letter] += 1) : (lookup[letter] = 1);
  }

  for (let i = 0; i < second.length; i++) {
    let letter = second[i];
    if (!lookup[letter]) {
      return false;
    } else {
      lookup[letter] -= 1;
    }
  }

  return true;
}
