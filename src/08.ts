const text: string = "cat";
function permute(str: string): string[] {
  const result: string[] = [];
  function helper(prefix: string, remaining: string): void {
    if (remaining.length === 0) {
      result.push(prefix);
    } else {
      for (let i = 0; i < remaining.length; i++) {
        helper(prefix + remaining[i], remaining.slice(0, i) + remaining.slice(i + 1));
      }
    }
  }
  helper('', str);
  return result;
}
const permutations = permute(text);
const output = 'Permutations: ' + permutations.join(', ') + 'Total permutations: ' + permutations.length;
console.log(output);
