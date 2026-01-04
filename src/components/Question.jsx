import Option from "./Option";

export default function Question({ data, selected, onSelect }) {
  return (
    <>
      <h2 style={{ marginBottom: 24 }}>{data.question}</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {data.options.map((opt) => (
          <Option
            key={opt}
            text={opt}
            selected={selected === opt}
            onClick={() => onSelect(opt)}
          />
        ))}
      </div>
    </>
  );
}
