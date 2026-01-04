import { useState } from "react";
import { shuffle } from "../utils/shuffle";

export function useQuiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const startQuiz = (quizQuestions) => {
    setQuestions(shuffle(quizQuestions));
    setCurrent(0);
    setAnswers({});
    setFinished(false);
  };

  const selectAnswer = (option) => {
    setAnswers((a) => ({ ...a, [current]: option }));
  };

  const next = () => {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
    }
  };

  const prev = () => setCurrent((c) => Math.max(0, c - 1));

  const reset = () => {
    setQuestions([]);
    setAnswers({});
    setFinished(false);
  };

  return {
    questions,
    current,
    answers,
    finished,
    startQuiz,
    selectAnswer,
    next,
    prev,
    reset,
  };
}
