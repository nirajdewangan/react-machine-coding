//Rotate Array by K Positions
function rotateArray(arr, k) {
    const n = arr.length;
    k = k % n;
    const rotated = [];
    for (let i = 0; i < n; i++) {
        rotated[(i + k) % n] = arr[i];
    }
    return rotated;
} 
console.log(rotateArray([1, 2, 3, 4, 5], 2)); // Output: [4, 5, 1, 2, 3]
console.log(rotateArray([1, 2, 3, 4, 5], 7)); // Output: [4, 5, 1, 2, 3]
