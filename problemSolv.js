function twoNumberAndSum(a, b) {
  const num_a = a;
  const num_b = b;
  const sum = a + b;

  return sum;
}

console.log(twoNumberAndSum(4, 5));

// function charCount(text) {
//   const count = text.length;
//   return count;
// }

// console.log(charCount("abogoboga"));

function charCountQuestion(str) {
  // Create an empty object to store the results
  // Loop through each character in the string (lakukan perulangan pada string untuk setiap karakter)
  // If the character is alphanumeric AND already exists in the object → increase its count
  // If the character is alphanumeric AND does not exist in the object → add it with value 1
  // If the character is not alphanumeric (spaces, punctuation, etc.) → skip/ignore it
  // Return the object
}

function charCount(str) {
  var result = {};

  for (var i = 0; i < str.length; i++) {
    var char = str[i].toLowerCase(); // lowercase dulu tiap karakter
    console.log("str[i]:", str[i]);

    // result[char]  -> buat property baru di object result dengan nama sesuai isi char
    if (result[char] > 0) {
      // Kalau karakter sudah ada di object → tambah hitungannya
      // akses atau buat property object menggunakan isi variabel sebagai nama key
      console.log("char:", result[char]);
      result[char]++;
    } else {
      // Kalau belum ada → tambahkan dengan nilai 1
      result[char] = 1;
    }
  }

  return result;
}

console.log(charCount("hello"));

function pushObj(text) {
  let newObject = {};
  newObject[text] = 1;
  return newObject; // you need add not only key but also value to object
  // for (let i = 0; i < text.length; i++) {
  //   const char = text[i];
  //   if (newObject[char] > 0) {
  //     newObject[char]++;
  //   } else {
  //     newObject[char] = 1;
  //   }
  // }
  // return newObject;
}

console.log(pushObj("abogobogaa"));

// ========= PROBLEM SOLVING PATTERN ============ //
// NAIVE SOLUTION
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
