export default function Home({ quizzes, onStart }) {
  return (
    <div className="app-shell">
      <div className="card">
        <h1 style={{ textAlign: "center", marginBottom: 12 }}>
          🎯 Choose Your Quiz
        </h1>

        <p style={{ textAlign: "center", marginBottom: 48 }}>
          Pick a topic and test your knowledge
        </p>

        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            style={{
              marginBottom: 32,
              padding: 32,
              borderRadius: 24,
              background:
                "linear-gradient(135deg, #f8fafc, #eef2ff)",
            }}
          >
            <h3>{quiz.title}</h3>
            <p style={{ margin: "8px 0 20px" }}>
              {quiz.description}
            </p>

            <button
              className="primary-btn"
              onClick={() => onStart(quiz)}
            >
              🚀 Start Quiz
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
