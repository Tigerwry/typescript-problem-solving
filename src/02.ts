const numbers: number[] = [11, 15, 2, 7, 6];
function isPrime(n: number): boolean {
  if (n < 2) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  if (isPrime(numbers[i])) {
    sum += numbers[i];
  }
}
console.log(sum);
