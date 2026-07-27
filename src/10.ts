const text: string = "s@atur!day";
let result = '';
for (let i = 0; i < text.length; i++) {
  const ch = text[i];
  if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
    result += ch;
  }
}
console.log(result);
