let arr = ["a", "b", "a", "c", "a"];
let count = {};
for (let i in arr) {
  count[arr[i]] = (count[arr[i]] || 0) + 1;
}
console.log(count);
// Output: { a: 3, b: 1, c: 1 }
