import "./Button.css";

function Button({
  variant = "primary",
  sub,
  type = "button",
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      className={`button button--${variant}`}
      onClick={onClick}
    >
      <span className="button__label">{children}</span>
      {sub && <span className="button__sub">{sub}</span>}
    </button>
  );
}

export default Button;
