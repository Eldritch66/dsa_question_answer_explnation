//Big O = cara menjelaskan hubungan antara ukuran input (n) dan waktu eksekusi
// 1. Suppose we want to write a fucntion that calculates the sum of all numbers from 1 up to (and including) some number n.
// “Kalau n makin besar, program ini makin lama seberapa cepat?”

// 1. O(n) - operasi bergantung seberapa banyak n yg di input
function addUpto(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) total += i;
  // why return outside loop bc it will stop in first iteration
  return total; //it's 21 bc total collected i value -> total = 1 + 2 + 3 + 4 + 5 + 6
}

// 2. Second Solutions O(1) — Constant
// its not depent on n because it's only have 3 operations
function addUpTo2(n) {
  return (n * (n + 1)) / 2;
}

console.log(addUpto(6));

// 3. O(n2) n kuadrat 2 -- kuadratic
function printAllPairs(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      console.log(i, j);
    }
  }
}

//Ada loop?
// → O(n)
// Ada nested loop?
// → O(n²)
// Tidak tergantung n?
// → O(1)
// Ada pembagian 2?
// → O(log n)
