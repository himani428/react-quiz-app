import { useState } from "react";
import Home from "./components/Home";
import QuizCard from "./components/QuizCard";
import Result from "./components/Result";
import { useQuiz } from "./hooks/useQuiz";
import { quizzes } from "./data/quizzes";

export default function App() {
  const [activeQuiz, setActiveQuiz] = useState(null);

  const {
    questions,
    current,
    answers,
    finished,
    startQuiz,
    selectAnswer,
    next,
    prev,
    reset,
  } = useQuiz();

  // HOME PAGE
  if (!activeQuiz) {
    return (
      <Home
        quizzes={quizzes}
        onStart={(quiz) => {
          setActiveQuiz(quiz);
          startQuiz(quiz.questions);
        }}
      />
    );
  }

  // RESULT PAGE
  if (finished) {
    return (
      <Result
        questions={questions}
        answers={answers}
        onHome={() => {
          reset();
          setActiveQuiz(null);
        }}
      />
    );
  }

  // QUIZ PAGE
  return (
    <QuizCard
      question={questions[current]}
      selected={answers[current]}
      onSelect={selectAnswer}
      onNext={next}
      onPrev={prev}
      current={current}
      total={questions.length}
    />
  );
}
