//second lowest in the array
function secondLowest(arr) {
  let firstLowest = Infinity,
    secondLowest = Infinity;
  for (let num of arr) {
    if (num < firstLowest) {
      secondLowest = firstLowest;
      firstLowest = num;
    } else if (num < secondLowest && num !== firstLowest) {
      secondLowest = num;
    }
  }
  return secondLowest === Infinity ? null : secondLowest;
}
console.log(secondLowest([4, 2, 1, 3])); // Output: 2
