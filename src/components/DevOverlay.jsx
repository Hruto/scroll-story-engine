import { useEffect, useState } from "react";

export default function DevOverlay({ state, progress }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = (e) => {
      if (e.shiftKey && e.key === "S") setVisible(v => !v);
    };
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, []);

  if (!visible) return null;

  return (
    <div className="dev">
      <div>State: {state}</div>
      <div>Scroll: {(progress * 100).toFixed(1)}%</div>
    </div>
  );
}
