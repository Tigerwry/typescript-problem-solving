const text: string = "abcaabbcc";
const uniqueChars: string[] = [];
for (let i = 0; i < text.length; i++) {
  const char = text[i];
  if (uniqueChars.indexOf(char) === -1) {
    uniqueChars.push(char);
  }
}
const output = 'Unique characters: ' + uniqueChars.join(', ') + 'Total unique characters: ' + uniqueChars.length;
console.log(output);
