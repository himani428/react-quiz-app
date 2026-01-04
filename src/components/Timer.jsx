import { useEffect, useState } from "react";

export default function Timer({ seconds, onTimeUp }) {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    if (time <= 0) {
      onTimeUp();
      return;
    }

    const interval = setInterval(() => {
      setTime((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [time, onTimeUp]);

  return (
    <div
      style={{
        fontSize: 14,
        fontWeight: 600,
        color: time < 10 ? "#dc2626" : "#0f172a",
      }}
    >
      ⏱ {time}s
    </div>
  );
}
