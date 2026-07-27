const numbers: number[] = [1, 2, 3, 4, 4, 5, 6, 6, 7];
const counts: { [key: number]: number } = {};
for (let i = 0; i < numbers.length; i++) {
  const value = numbers[i];
  if (counts[value] === undefined) {
    counts[value] = 1;
  } else {
    counts[value] += 1;
  }
}
const repeated: number[] = [];
for (const key in counts) {
  if (counts.hasOwnProperty(key) && counts[key] > 1) {
    repeated.push(Number(key));
  }
}
console.log(repeated);
