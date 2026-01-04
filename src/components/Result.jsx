export default function Result({ questions, answers, onHome }) {
  const score = questions.filter(
    (q, i) => q.answer === answers[i]
  ).length;

  return (
    <div className="app-shell">
      <div className="card">
        <h1 style={{ textAlign: "center" }}>
          🎉 Quiz Completed
        </h1>

        <p style={{ textAlign: "center", margin: "20px 0" }}>
          You scored <b>{score}/{questions.length}</b>
        </p>

        {questions.map((q, i) => (
          <div key={i} style={{ marginBottom: 20 }}>
            <b>{i + 1}. {q.question}</b>
            <p style={{ color: answers[i] === q.answer ? "green" : "red" }}>
              Your answer: {answers[i] || "Not answered"}
            </p>
            {answers[i] !== q.answer && (
              <p style={{ color: "green" }}>
                Correct: {q.answer}
              </p>
            )}
          </div>
        ))}

        <div style={{ textAlign: "center", marginTop: 30 }}>
          <button className="primary" onClick={onHome}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
