import { motion } from "framer-motion";
import Question from "./Question";
import ProgressBar from "./ProgressBar";
import Timer from "./Timer";

export default function QuizCard({
  question,
  selected,
  onSelect,
  onNext,
  onPrev,
  current,
  total,
  onTimeUp,
}) {
  return (
    <div className="app-shell">
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <ProgressBar current={current} total={total} />
          <Timer seconds={30} onTimeUp={onTimeUp} />
        </div>

        <Question
          data={question}
          selected={selected}
          onSelect={onSelect}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 32,
          }}
        >
          <button
            onClick={onPrev}
            disabled={current === 0}
            className="secondary-btn"
          >
            ← Back
          </button>

          <button onClick={onNext} className="primary-btn">
            Next →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
