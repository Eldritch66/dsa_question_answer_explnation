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

// ============= SEMENTARA DARI PROBLEMSOLVEPATTERNS
function same(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    let correctIndex = arr2.indexOf(arr1[i] ** 2);

    if (correctIndex === -1) {
      return false;
    }

    arr2.splice(correctIndex, 1);
  }

  return true;
}

same([1, 2, 3], [4, 1, 9]); // true  → 1²=1 ✓, 2²=4 ✓, 3²=9 ✓
same([1, 2, 3], [1, 9]); // false → tidak ada 4 (2²)
same([1, 1, 2], [4, 4, 1]); // false → ada dua 1, butuh dua 1² = dua 1, bukan dua 4

function sumZero(arr) {
  let left = 0;
  let right = arr.length - 1;

  //Gunakan left < right bukan left <= right untuk
  //menghindari false positive dari elemen yang
  //dibandingkan dengan dirinya sendiri.
  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === 0) return [arr[left], arr[right]];
    else if (sum > 0) right--;
    else left++;
  }
}

console.log(sumZero([-3, -1, 0, 1, 3])); // ✅ sudah sorted, langsung bisa diproses
console.log(sumZero([3, -1, 0, -3, 1])); // ❌ belum sorted, pola ini tidak akan bekerja benar
