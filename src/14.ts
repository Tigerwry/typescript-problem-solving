const amount: number = 546;
const notes: number[] = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
let remaining = amount;
const parts: string[] = [];
for (let i = 0; i < notes.length; i++) {
  const note = notes[i];
  const count = Math.floor(remaining / note);
  if (count > 0) {
    parts.push(note + ' x ' + count);
    remaining -= note * count;
  }
}
console.log(parts.join(' '));
