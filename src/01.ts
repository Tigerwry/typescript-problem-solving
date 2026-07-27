const numbers: number[] = [11, 7, 2, 15, 6];
let max1 = -Infinity;
let max2 = -Infinity;
for (let i = 0; i < numbers.length; i++) {
  const value = numbers[i];
  if (value > max1) {
    max2 = max1;
    max1 = value;
  } else if (value > max2) {
    max2 = value;
  }
}
console.log(max1 - max2);
