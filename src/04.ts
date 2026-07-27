const numbers: number[] = [0, 1, 2, 4, 5];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
const n = numbers.length;
const missing = (n * (n + 1)) / 2 - sum;
console.log(missing);
