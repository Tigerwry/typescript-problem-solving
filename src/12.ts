function isValidBinary(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch !== '0' && ch !== '1') {
      return false;
    }
  }
  return true;
}
const binary1: string = "1001";
const binary2: string = "2001";
console.log(isValidBinary(binary1));
console.log(isValidBinary(binary2));
