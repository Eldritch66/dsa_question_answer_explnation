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

// function countUniqueValues(arrays) {
//   // add whatever parameters you deem necessary - good luck!

//   if (arrays.length === 0) {
//     return 0;
//   }

//   let left = 0;
//   let right = 1;
//   let uniqueValue = 0;

//   while (right < arrays.length) {
//     let indexLeft = arrays[left];
//     let indexRight = arrays[right];

//     if (indexLeft !== indexRight) {
//       uniqueValue++;
//       left++;
//       right++;
//     } else if (indexRight === indexLeft) {
//       right++;
//     } else {
//       return uniqueValue;
//     }
//   }
// }

function countUniqueValues(arrays) {
  if (arrays.length === 0) {
    return 0;
  }

  let left = 0;
  let right = 1;
  let uniqueValue = 1;

  while (right < arrays.length) {
    let indexLeft = arrays[left];
    let indexRight = arrays[right];

    if (indexLeft !== indexRight) {
      uniqueValue++;
      left = right;
    }

    right++;
  }

  return uniqueValue;
}

console.log(countUniqueValues([1, 1, 1, 1, 1, 2])); // 2
console.log(countUniqueValues([1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13])); // 7
console.log(countUniqueValues([])); // 0
console.log(countUniqueValues([-2, -1, -1, 0, 1])); // 4

function maxSubarraySum(arr, num) {
  let maxSum = 0;
  let tempSum = 0;
  if (arr.length < num) return null;
  for (let i = 0; i < num; i++) {
    maxSum += arr[i];
  }
  tempSum = maxSum;
  for (let i = num; i < arr.length; i++) {
    tempSum = tempSum - arr[i - num] + arr[i];
    maxSum = Math.max(maxSum, tempSum);
  }
  return maxSum;
}

maxSubarraySum([2, 6, 9, 2, 1, 8, 5, 6, 3], 3);
