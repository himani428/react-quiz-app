export default function Option({ text, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        textAlign: "left",
        padding: "14px 18px",
        borderRadius: 14,
        border: selected ? "2px solid #6366f1" : "1px solid #e2e8f0",
        background: selected ? "#eef2ff" : "#f8fafc",
      }}
    >
      {text}
    </button>
  );
}
