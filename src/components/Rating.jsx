import { useState } from "react";
import "./Rating.css";

const stars = [1, 2, 3, 4, 5];

function Rating({ value, onChange, readOnly }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  const handleClick = (n) => {
    if (readOnly) return;
    onChange(n === value ? 0 : n);
  };

  const handleEnter = (n) => {
    if (readOnly) return;
    setHover(n);
  };

  return (
    <div
      className="rating"
      role="radiogroup"
      aria-label="評価"
      onMouseLeave={() => setHover(0)}
    >
      {stars.map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n}点`}
          className={`rating__star ${n <= shown ? "rating__star--on" : ""}`}
          onClick={() => handleClick(n)}
          onMouseEnter={() => handleEnter(n)}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default Rating;
