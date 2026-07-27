const totalQuestions: number = 15;
const totalMarks: number = 100;
let fiveMarkCount = 0;
let tenMarkCount = 0;
for (let i = 0; i <= totalQuestions; i++) {
  const tenCount = i;
  const fiveCount = totalQuestions - i;
  if (fiveCount * 5 + tenCount * 10 === totalMarks) {
    fiveMarkCount = fiveCount;
    tenMarkCount = tenCount;
    break;
  }
}
console.log('5-mark questions: ' + fiveMarkCount + '10-mark questions: ' + tenMarkCount);
