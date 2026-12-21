// FAQ: click a question to open or close its answer.
// Works for any number of questions (q1/a1, q2/a2, ...).
document.querySelectorAll('.question-container').forEach((question) => {
  const answer = document.getElementById(question.id.replace(/^q/, 'a'))
  if (!answer) return
  question.addEventListener('click', () => {
    $(answer).toggleClass("slidedown slideup");
  })
})
