export const compareAnswer = (test: string | undefined, answer: string | undefined) => {
  if (test !== answer && answer) return answer;
  return true;
}
