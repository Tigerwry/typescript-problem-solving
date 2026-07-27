const numbers: number[] = [11, 7, 7, 11, 2, 15, 6, 6];
const uniqueNumbers: number[] = [];
for (let i = 0; i < numbers.length; i++) {
  const value = numbers[i];
  if (uniqueNumbers.indexOf(value) === -1) {
    uniqueNumbers.push(value);
  }
}
let sum = 0;
for (let i = 0; i < uniqueNumbers.length; i++) {
  sum += uniqueNumbers[i];
}
console.log(sum);
