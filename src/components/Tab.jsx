import "./Tab.css";

function Tab({ label, sub, count, active, onClick }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={`tab ${active ? "tab--active" : ""}`}
      onClick={onClick}
    >
      <span className="tab__label">{label}</span>
      {sub && <span className="tab__sub">{sub}</span>}
      {count && <span className="tab__count">{count}</span>}
    </button>
  );
}

export default Tab;
