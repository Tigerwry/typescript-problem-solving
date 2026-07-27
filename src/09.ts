const passwordLength: number = 8;
const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lower = 'abcdefghijklmnopqrstuvwxyz';
const digits = '0123456789';
const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
function randomChar(source: string): string {
  return source[Math.floor(Math.random() * source.length)];
}
let password = '' + randomChar(upper) + randomChar(lower) + randomChar(digits) + randomChar(special);
const allChars = upper + lower + digits + special;
for (let i = password.length; i < passwordLength; i++) {
  password += randomChar(allChars);
}
console.log(password);
