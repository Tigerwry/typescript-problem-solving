const numbers: number[] = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];
const counts: { [key: number]: number } = {};
for (let i = 0; i < numbers.length; i++) {
  const value = numbers[i];
  if (counts[value] === undefined) {
    counts[value] = 1;
  } else {
    counts[value] += 1;
  }
}
const output = '1: ' + counts[1] + '2: ' + counts[2] + '3: ' + counts[3] + '4: ' + counts[4];
console.log(output);
