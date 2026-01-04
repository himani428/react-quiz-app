export default function ProgressBar({ current = 0, total = 1 }) {
  const percent = Math.min(
    100,
    Math.round(((current + 1) / total) * 100)
  );

  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          height: 10,
          background: "#e5e7eb",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: "100%",
            background:
              "linear-gradient(90deg, #6366f1, #22d3ee)",
            transition: "width 0.5s ease",
          }}
        />
      </div>

      <p
        style={{
          marginTop: 6,
          fontSize: 13,
          color: "#475569",
        }}
      >
        Question {current + 1} of {total}
      </p>
    </div>
  );
}
