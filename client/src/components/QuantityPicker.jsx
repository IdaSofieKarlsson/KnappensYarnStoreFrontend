import "./QuantityPicker.css";

const MIN = 1;
const MAX = 99;

// Lets the user pick an amount with minus/plus buttons or by typing.
export default function QuantityPicker({ id, value, onChange }) {
  function handleInput(event) {
    const number = Number.parseInt(event.target.value, 10);
    if (Number.isNaN(number)) {
      onChange(MIN);
      return;
    }
    onChange(Math.min(MAX, Math.max(MIN, number)));
  }

  return (
    <div className="quantity">
      <button
        type="button"
        className="quantity-btn"
        onClick={() => onChange(value - 1)}
        disabled={value <= MIN}
        aria-label="Minska antal"
      >
        −
      </button>
      <input
        id={id}
        className="quantity-input"
        type="number"
        inputMode="numeric"
        min={MIN}
        max={MAX}
        value={value}
        onChange={handleInput}
      />
      <button
        type="button"
        className="quantity-btn"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX}
        aria-label="Öka antal"
      >
        +
      </button>
    </div>
  );
}
