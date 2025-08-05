async function loadQuestions() {
  const res = await fetch('/api/questions');
  const data = await res.json();
  const container = document.getElementById('quiz');
  data.forEach((q, i) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <p>${i + 1}. ${q.text}</p>
      <label><input type="radio" name="q${q.id}" value="A"> ${q.optionA}</label><br>
      <label><input type="radio" name="q${q.id}" value="B"> ${q.optionB}</label><br>
      <label><input type="radio" name="q${q.id}" value="C"> ${q.optionC}</label><br>
      <label><input type="radio" name="q${q.id}" value="D"> ${q.optionD}</label><br>
    `;
    container.appendChild(div);
  });
}
function submitAnswers() {
  alert("Answers submitted. (In full version, this will be graded!)");
}
loadQuestions();
