const text: string = "I am a SQA Engineer";
let result = '';
for (let i = 0; i < text.length; i++) {
  const ch = text[i];
  const lower = ch.toLowerCase();
  if (lower !== 'a' && lower !== 'e' && lower !== 'i' && lower !== 'o' && lower !== 'u') {
    result += ch;
  }
}
result = result.toLowerCase().replace(/\s+/g, ' ').trim();
console.log(result);
